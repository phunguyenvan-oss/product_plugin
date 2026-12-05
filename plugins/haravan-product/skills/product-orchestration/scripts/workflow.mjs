import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { spawnSync, execFileSync } from 'node:child_process';

const workflows = new Set([
  'product-discovery', 'requirement-to-design', 'product-to-dev', 'change-impact', 'product-content',
  'dev-qc-delivery',
]);
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const fail = message => { throw new Error(message); };
const string = (value, label) => {
  if (typeof value !== 'string' || !value.trim()) fail('Missing or invalid ' + label);
  return value;
};
const array = (value, label) => {
  if (!Array.isArray(value)) fail('Expected an array for ' + label);
  return value;
};
const emit = value => console.log(JSON.stringify(value, null, 2));

function main() {
  const [action, requestedRoot] = process.argv.slice(2);
  const input = JSON.parse(fs.readFileSync(0, 'utf8'));
  const git = (args, cwd) => execFileSync('git', args, {
    cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  const root = fs.realpathSync(git(['rev-parse', '--show-toplevel'], string(requestedRoot, 'repo root')));
  const repoGit = args => git(args, root);
  const branch = repoGit(['rev-parse', '--abbrev-ref', 'HEAD']);
  const head = repoGit(['rev-parse', 'HEAD']);
  const workflow = string(input.workflow, 'workflow');
  const task = string(input.task, 'task');
  if (!workflows.has(workflow)) fail('Unknown workflow');
  const id = hash([root, branch, workflow, task]).slice(0, 24);
  const stateRoot = input.stateRoot
    ? fs.realpathSync(string(input.stateRoot, 'stateRoot'))
    : root;
  const relativeState = input.stateRoot ? ['haravan-product', 'runs'] : ['.product-workflow', 'runs'];
  let directory = stateRoot;
  for (const component of relativeState) {
    directory = path.join(directory, component);
    if (!fs.existsSync(directory)) {
      if (action !== 'start') fail('Run storage is missing; check the saved storage path');
      try { fs.mkdirSync(directory, { mode: 0o700 }); }
      catch (error) { if (error.code !== 'EEXIST') throw error; }
    }
    if (!fs.lstatSync(directory).isDirectory()) fail('Run directory must be a real directory');
  }
  const file = path.join(directory, id + '.json');
  const lock = file + '.lock';
  try { fs.mkdirSync(lock, { mode: 0o700 }); }
  catch (error) {
    if (error.code === 'EEXIST') fail('Run is locked. Retry after the active command exits; inspect stale lock: ' + lock);
    throw error;
  }
  try {
    if (fs.existsSync(file) && !fs.lstatSync(file).isFile()) fail('Run record must be a regular file');
    const saved = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
    if (saved && (saved.schema !== 1 || saved.id !== id || saved.root !== root ||
        saved.branch !== branch || saved.workflow !== workflow || saved.task !== task)) {
      fail('Run record identity or schema does not match');
    }
    if (!saved && action !== 'start') fail('Run not found in the selected storage');
    const save = state => {
      const temporary = file + '.' + randomUUID() + '.tmp';
      try {
        fs.writeFileSync(temporary, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }, null, 2) + '\n',
          { mode: 0o600, flag: 'wx' });
        fs.renameSync(temporary, file);
      } finally {
        if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
      }
    };
    const stageList = () => {
      const yaml = fs.readFileSync(new URL('../../../workflows/' + workflow + '.yaml', import.meta.url), 'utf8');
      const stages = [...yaml.matchAll(/^  - name: ([a-z_]+)\r?$/gm)].map(match => match[1]);
      if (!stages.length || new Set(stages).size !== stages.length) fail('Invalid bundled workflow stages');
      return stages;
    };
    if (action === 'start') {
      if (saved) return emit({ file, ...saved });
      const state = { schema: 1, id, root, branch, workflow, task, head, stages: stageList(), completed: [],
        phase: 'IN_PROGRESS', validation: null, decision: null };
      save(state);
      return emit({ file, ...state });
    }
    const state = saved;
    const next = () => state.stages[state.completed.length] ?? null;
    if (action === 'status' || action === 'resume') {
      const workflowChanged = JSON.stringify(state.stages) !== JSON.stringify(stageList());
      return emit({ file, ...state, nextStage: next(), currentHead: head,
        needsReconcile: state.head !== head || workflowChanged });
    }
    if (action === 'cleanup' && input.outcome === 'cancelled') {
      fs.unlinkSync(file);
      return emit({ id, outcome: 'cancelled' });
    }
    if (action === 'restart') {
      string(input.reason, 'restart reason');
      Object.assign(state, { head, stages: stageList(), completed: [], phase: 'IN_PROGRESS',
        validation: null, decision: null, restartReason: input.reason });
      save(state);
      return emit({ file, ...state, nextStage: next() });
    }
    if (state.head !== head || JSON.stringify(state.stages) !== JSON.stringify(stageList())) {
      fail('HEAD or bundled workflow changed. Reconcile repository changes before restarting this run.');
    }
    const snapshot = paths => hash([head, ...array(paths, 'paths').map(relative => {
      string(relative, 'artifact path');
      const target = path.resolve(root, relative);
      if (path.isAbsolute(relative) || !target.startsWith(root + path.sep) ||
          !fs.realpathSync(target).startsWith(root + path.sep) || !fs.lstatSync(target).isFile()) {
        fail('Expected a regular artifact within the target repository: ' + relative);
      }
      return [relative, createHash('sha256').update(fs.readFileSync(target)).digest('hex')];
    })]);
    const hasValidation = stage => state.validation?.stage === stage &&
      state.validation.passed && snapshot(state.validation.paths) === state.validation.digest;
    const hasApproval = () => state.decision?.approved &&
      snapshot(state.decision.paths) === state.decision.digest;

    if (action === 'validate') {
      if (state.phase === 'WAITING_FOR_PO') fail('Record the PO decision before continuing');
      const paths = array(input.paths, 'artifact paths');
      const digest = snapshot(paths);
      const checks = array(input.checks, 'checks');
      const refs = array(input.refs ?? [], 'pinned refs');
      if (!checks.length && !refs.length) fail('Supply a documented check or a pinned Git reference');
      const results = checks.map(check => {
        const [command, ...args] = array(check, 'check argv');
        string(command, 'check executable');
        if (args.some(arg => typeof arg !== 'string')) fail('Check arguments must be strings');
        const result = spawnSync(command, args, { cwd: root, shell: false, encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1024 * 1024, timeout: 120_000 });
        if (result.stdout) process.stderr.write(result.stdout);
        if (result.stderr) process.stderr.write(result.stderr);
        return { executable: path.basename(command), exitCode: result.status,
          error: result.error?.code ?? null, passed: result.status === 0 };
      });
      for (const ref of refs) {
        const refPath = string(ref.path, 'pinned path');
        if (!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(ref.sha) || path.isAbsolute(refPath) ||
            refPath.split(/[\\/]/).some(part => ['.', '..', ''].includes(part))) fail('Invalid pinned Git reference');
        let passed = false;
        try {
          passed = repoGit(['cat-file', '-t', ref.sha]) === 'commit' &&
            repoGit(['cat-file', '-t', ref.sha + ':' + refPath]) === 'blob';
        } catch { /* Git cannot resolve this revision or path. */ }
        results.push({ sha: ref.sha, path: refPath, passed });
      }
      state.validation = { stage: next(), paths, digest, results,
        passed: results.every(result => result.passed) && snapshot(paths) === digest };
      save(state);
      emit(state.validation);
      if (!state.validation.passed) process.exitCode = 1;
      return;
    }
    if (action === 'wait') {
      if (!next()) fail('There is no pending stage');
      if (state.phase === 'WAITING_FOR_PO') fail('A decision is already pending');
      const paths = array(input.paths, 'reviewed artifact paths');
      state.decision = { stage: next(), question: string(input.question, 'PO question'),
        paths, digest: snapshot(paths), approved: false };
      state.phase = 'WAITING_FOR_PO';
    } else if (action === 'record-decision') {
      if (state.phase !== 'WAITING_FOR_PO' || !state.decision) fail('No PO decision is pending');
      if (snapshot(state.decision.paths) !== state.decision.digest) fail('Reviewed artifacts changed; restart and request review again');
      if (typeof input.approved !== 'boolean') fail('Supply the actual PO decision');
      Object.assign(state.decision, { approved: input.approved, evidence: string(input.evidence, 'PO decision reference') });
      state.phase = input.approved ? 'IN_PROGRESS' : 'BLOCKED';
    } else if (action === 'checkpoint') {
      if (state.phase !== 'IN_PROGRESS') fail('Run is ' + state.phase);
      if (!next() || next() !== input.stage) fail('Next stage is ' + next());
      if (!['completed', 'skipped'].includes(input.outcome)) fail('Invalid checkpoint outcome');
      const evidence = string(input.evidence, 'stage evidence or skip reason');
      if (input.outcome === 'completed') {
        if (input.requiresValidation === true && !hasValidation(next())) fail('Fresh passing validation required');
        if (input.requiresApproval === true && !hasApproval()) fail('Current PO approval required');
        if (workflow === 'product-to-dev' && next() === 'handoff' &&
            (!hasApproval() || !hasValidation('handoff') ||
             !state.validation.results.some(result => result.sha && result.passed))) {
          fail('Dev handoff requires current PO approval and verified pinned Git references');
        }
      }
      state.completed.push({ stage: next(), outcome: input.outcome, evidence,
        validation: state.validation?.stage === next() ? state.validation : null });
    } else if (action === 'cleanup' && input.outcome === 'completed') {
      if (next() || state.phase !== 'IN_PROGRESS') fail('Required stages or decision still pending');
      if (state.decision?.approved && !hasApproval()) fail('Approved artifacts changed');
      string(input.report, 'final summary or project report reference');
      fs.unlinkSync(file);
      return emit({ id, outcome: 'completed' });
    } else {
      fail('Unknown action or outcome');
    }
    save(state);
    emit({ file, ...state, nextStage: next() });
  } finally {
    fs.rmdirSync(lock);
  }
}

try { main(); } catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

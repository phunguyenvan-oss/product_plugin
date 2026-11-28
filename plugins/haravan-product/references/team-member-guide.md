# Install Haravan Product in Codex and Claude Desktop

## Codex

Open Terminal on macOS with **⌘ Space**, type `Terminal`, then press Return. Run:

```bash
codex plugin marketplace add phunguyenvan-oss/product_plugin
codex plugin marketplace list
codex plugin add haravan-product@haravan-product-marketplace
codex plugin list
```

To refresh the marketplace:

```bash
codex plugin marketplace upgrade haravan-product-marketplace
```

Start a new Codex session after installation or update.

## Claude Desktop Pro/Plus

1. Open **Plugins** in the sidebar (some versions show **Customize**).
2. Choose **Add → Add marketplace → Add from a repository**.
3. Enter `phunguyenvan-oss/product_plugin` and select **Sync**.
4. Install or enable **Haravan Product** from the marketplace.

To update, open the marketplace and choose **Sync**.

## Use the plugin

Ask for the product task and provide the relevant project repository, source links, and any required role, workflow, destination, template, or approval context. The plugin intentionally does not assume project-specific routing or access. Follow the target project's own instructions and report blockers when required context is missing.

# Odysseus Plugins

A demo plugin repository for [Odysseus](https://github.com/Zen0-99/odysseus).

## Hello Odysseus Plugin

| Field | Value |
|-------|-------|
| **ID** | `io.odysseus.hello` |
| **Name** | Hello Odysseus |
| **Version** | 1.0.0 |
| **Description** | A demo plugin that changes the app title to "Odysseus Plugins". |

## Usage

1. Open Odysseus
2. Click the **Plugins** button in the sidebar
3. Paste this repo URL: `https://github.com/YOUR_USERNAME/odysseus-plugins`
4. Click **Discover**
5. Check **Hello Odysseus** and click **Install Selected**
6. Reload the page when prompted

## Plugin Manifest Format

Each plugin folder contains:

- `odysseus-plugin.json` — metadata and entrypoints
- `plugin.js` — frontend script injected on page load

### `odysseus-plugin.json`

```json
{
  "id": "io.odysseus.hello",
  "name": "Hello Odysseus",
  "version": "1.0.0",
  "description": "...",
  "author": "Your Name",
  "tags": ["demo"],
  "entrypoints": {
    "frontend": "plugin.js"
  }
}
```

## License

MIT

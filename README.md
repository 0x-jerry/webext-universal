# Universal Extension

A browser extension with mouse gestures, auto URL redirects, and a new tab dashboard.

## Gestures

Hold the right mouse button and drag to perform a gesture:

- `↓→`: Close current tab
- `←↑`: Restore closed tab
- `→↑`: Scroll current page to top
- `→↓`: Scroll current page to bottom
- `↑`: Scroll up
- `↓`: Scroll down
- `→`: History forward
- `←`: History back

## Features

- **Mouse gestures** on web pages (disabled on macOS)
- **Auto redirect** with code-configured rules in `services/modules/redirect/rules/`
- **New tab page** with bookmarks bar, top sites, recently closed tabs, history, and search

### Auto redirect rules

Rules are hardcoded in `services/modules/redirect/rules/` (one file per site, e.g. `npm.ts`); rebuild the extension after editing them. Each rule provides `match(url)` and `buildTarget(url)`:

```ts
{
  name: 'Rule name',
  match: (url) => url.hostname === 'example.com',
  buildTarget: (url) => `https://example.com${url.pathname}`,
}
```

The first enabled rule that produces a valid, different HTTP(S) URL wins. Redirect targets are not re-matched in the same navigation.

### Add Vocab context menu

Selecting text and choosing **My Tools → Add Vocab** sends this message to the native messaging host `app.mytools.desktop`:

```json
{
  "tool": "vocab",
  "data": { "action": "add", "word": "<selected text>" }
}
```

The desktop app must install a native messaging host manifest, for example:

```json
{
  "name": "app.mytools.desktop",
  "description": "My Tools native host",
  "path": "C:\\path\\to\\mytools-host.exe",
  "type": "stdio",
  "allowed_origins": ["chrome-extension://<extension-id>/"]
}
```

The host reads and writes native-endian 32-bit length-prefixed JSON over stdin/stdout and must reply to each request with a JSON message such as `{ "ok": true }`.

On Windows, register the manifest path under `HKCU\Software\Google\Chrome\NativeMessagingHosts\app.mytools.desktop` for Chrome (and the equivalent Edge/Chromium key if needed). For Firefox, use `allowed_extensions` in the manifest and register it under `HKCU\Software\Mozilla\NativeMessagingHosts\app.mytools.desktop`.

## Install

Download the extension from the [release] page.

[release]: https://github.com/0x-jerry/webext-universal/releases

## Development

```sh
bun install
bun run dev          # Chrome
bun run dev:firefox  # Firefox
```

Build and package:

```sh
bun run build
bun run build:firefox
bun run zip
bun run zip:firefox
bun run pack:crx
```

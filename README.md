# Universal Extension

A browser extension with mouse gestures and a new tab dashboard.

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
- **New tab page** with bookmarks bar, top sites, recently closed tabs, history, and search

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

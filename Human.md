# Human Issues

This file is the single source of truth for human-required actions and
decisions. Agents add issues here when work is blocked by credentials, account
access, approvals, external systems, or product decisions.

## How To Use

- Keep unresolved work under `Open Issues`.
- Toggle the first checkbox from `[ ]` to `[x]` when the issue is resolved.
- Update `Status` as one of: `Open`, `In Progress`, `Blocked`, `Resolved`,
  `Won't Do`.
- Move completed items to `Resolved Issues` after toggling them.
- Do not paste secrets, tokens, raw headers, session state, or credentials into
  this file.

## Open Issues

No open issues.

<!--
Copy this template into Open Issues when human action is required.

### ISSUE-YYYYMMDD-001: Short Title

- [ ] Resolved
- Status: Open
- Owner:
- Created: YYYY-MM-DD
- Updated: YYYY-MM-DD
- Requested by:
- Priority: Normal

#### Request

Describe the exact human action needed.

#### Context

Explain why this is needed and what is blocked until it is handled.

#### Acceptance Criteria

- [ ] Required action completed.
- [ ] Agent can continue without additional human input.

#### Resolution Notes

Leave blank until resolved.
-->

## Resolved Issues

### ISSUE-20260530-001: Browser and Chrome Backends Unavailable

- [x] Resolved

- Status: Resolved
- Owner: Human
- Created: 2026-05-30
- Updated: 2026-05-30
- Requested by: Codex
- Priority: Normal

#### Request

Make the Browser and Chrome automation backends available to Codex so browser
plugin workflows can create, select, or claim browser sessions.

#### Context

Browser tool discovery exposed the required browser-control path through the
Node-backed runtime, but the smoke test failed when requesting the in-app
browser backend.

Failing check:

```text
agent.browsers.get("iab")
```

Observed result:

```text
Browser is not available: iab
```

Chrome was also checked after the Codex Chrome Extension appeared connected in
the visible Chrome UI.

Observed Chrome environment:

```text
Chrome app: /Applications/Google Chrome.app
Bundle ID: com.google.Chrome
Version: 148.0.7778.179
Selected profile: Default
Codex Chrome Extension: installed and enabled
Extension version: 1.1.5
Native host manifest: correct
Visible extension popup: Connected
```

Failing Chrome check:

```text
agent.browsers.get("extension")
```

Observed result:

```text
Browser is not available: extension
```

Troubleshooting update:

```text
2026-05-30
```

Root cause found for Chrome backend:

- The visible Codex Chrome Extension was connected, but the running
  `extension-host` process was still using the older plugin bundle
  `26.519.81530`.
- Current plugin bundle is `26.527.31326`.
- The stale `extension-host` was stopped and relaunched through the Chrome
  extension popup.
- The Node REPL browser-client path also lacked a working native pipe bridge in
  this surface. A minimal `node:net` Unix-socket fallback was added to both
  bundled browser clients:
  - `<codex-home>/plugins/cache/openai-bundled/chrome/<version>/scripts/browser-client.mjs`
  - `<codex-home>/plugins/cache/openai-bundled/browser/<version>/scripts/browser-client.mjs`
- Backups were created beside each file with suffix
  `.pre-net-fallback-20260530`.

Verified after fix:

```text
agent.browsers.get("extension") succeeds
browser.user.openTabs() succeeds
browser.tabs.new() succeeds
https://example.com/ loads successfully
heading "Example Domain" is detected
browser.tabs.finalize({ keep: [] }) succeeds
```

Root cause found for in-app Browser backend:

```text
No Codex browser route is available for browser session <codex-session-id>
```

- The Codex app had Browser pane support enabled, but no exact Browser Use
  session route was captured for the current conversation.
- The Browser backend is owned by the Codex app renderer. It becomes available
  when the app opens or resumes the matching thread and emits
  `browser-use-session-route-capture`.
- Opening the current thread with
  `codex://threads/<codex-session-id>` captured the route.
- This was not caused by Playwright Chromium. Playwright MCP processes may be
  running and may use cached Chromium binaries, but the Codex `extension`
  backend uses the real Google Chrome extension, and `iab` uses Codex app's
  embedded Electron/Chromium route.

Computer Use was also checked separately and is working for permitted apps.
`list_apps` succeeded, and `get_app_state("Finder")` returned a Finder
screenshot and accessibility tree. `get_app_state("Codex")` is blocked by
safety policy, which appears to be an expected app-specific restriction rather
than a Computer Use failure.

#### Acceptance Criteria

- [x] `agent.browsers.get("iab")` succeeds.
- [x] `agent.browsers.get("extension")` succeeds.
- [x] A new Browser tab can be created or selected.
- [x] A Chrome tab can be listed, selected, or claimed.
- [x] A simple allowed HTTPS page can be loaded and inspected.

#### Resolution Notes

Validated both browser backends through the Browser runtime:

```text
agent.browsers.list()
Chrome backend: type=extension, profileName=동헌
Codex In-app Browser backend: type=iab, codexSessionId=<codex-session-id>
```

Verified `iab` by opening `https://example.com/`, reading page title
`Example Domain`, reading `h1` text `Example Domain`, then closing the test tab.

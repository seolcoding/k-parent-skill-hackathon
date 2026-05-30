# Remotion + SuperTonic Integration

## Local Sources

- `vendor/remotion-dev-skills`: shallow clone of `https://github.com/remotion-dev/skills`
- `vendor/supertone-inc-supertonic`: shallow clone of `https://github.com/supertone-inc/supertonic`
- `workspaces/04-video-demo`: local Remotion demo workspace

## Demo Contract

- Composition id: `ParentTravelBeatDemo`
- Duration: 180 seconds
- FPS: 30
- Frames: 5400
- Beat structure: 12 beats, 15 seconds each

## Verification

```bash
cd workspaces/04-video-demo
pnpm test
pnpm compositions
pnpm still
```

SuperTonic repository and Python import smoke:

```bash
node workspaces/04-video-demo/scripts/supertone-smoke.mjs
```

The current smoke test validates local repository integration and Python import availability.
Full voice synthesis can be enabled later with the SuperTonic model assets or the local
`supertonic serve --host 127.0.0.1 --port 7788` endpoint.

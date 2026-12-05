# E club

React website for the technology and innovation club at Borg El Arab Technological University.

## Development

Install Bun, then run:

```sh
bun install
bun run dev
```

```sh
bun run test
bun run lint
```

## Structure

- `src/routes`: pages and route metadata.
- `src/components`: shared layout and interface controls.
- `src/lib`: club catalog, validation, and server-side recommendations.
- `src/test`: behavioral tests.

## Current functionality

Pages support mobile layouts, theme selection, gallery filtering, and AI activity recommendations. Registration and contact forms validate details only; they do not save records or send messages. Firebase authentication and database integration are pending configuration.

Provider dependencies and generated integration files retain their required names. Store private credentials in the deployment's secret settings, never in source control. Firebase public web configuration is not a private database credential.

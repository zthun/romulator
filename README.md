# Romulator

Romulator helps you organize a ROM library by browsing games and systems,
viewing associated media and metadata, and configuring the library in a browser.
It can sit alongside an emulator frontend such as EmulationStation Desktop
Edition and uses the filesystem for storage.

## Packages

| Package                                                            | Description                                                                 |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| [`@zthun/romulator-api`](./packages/romulator-api/README.md)       | NestJS service for game library files, metadata, media, jobs, and settings. |
| [`@zthun/romulator-web`](./packages/romulator-web/README.md)       | React interface for the Romulator API.                                      |
| [`@zthun/romulator-client`](./packages/romulator-client/README.md) | Shared TypeScript models, builders, and type guards.                        |
| [`@zthun/romulator-scrape`](./packages/romulator-scrape/README.md) | Placeholder package for future metadata and media scraping.                 |

## Local Development

Use Node.js 24 or newer, the repository’s pinned Yarn version, and Docker
Compose. Set the games folder to `/root/Games` in the
[API configuration file](./packages/romulator-api/README.md#configure-the-library)
before the first start. With Corepack enabled, run these commands from the
repository root.

```sh
yarn install
docker compose up
```

Open [the web app on port 5173](http://localhost:5173) or
[the API docs on port 3000](http://localhost:3000/api/docs).
[Compose](./docker-compose.yml) mounts `~/Games` at `/root/Games` and
`~/.zthunworks/romulator` for persisted settings and jobs. See the
[API’s library setup](./packages/romulator-api/README.md#configure-the-library)
for the expected directories and metadata.

Run these commands from the repository root to check or build the workspaces.

| Command      | Purpose                         |
| ------------ | ------------------------------- |
| `yarn check` | Run TypeScript type checks.     |
| `yarn lint`  | Run ESLint.                     |
| `yarn test`  | Run tests and collect coverage. |
| `yarn build` | Build the workspace packages.   |

## License

Licensed under the [MIT License](./LICENSE).

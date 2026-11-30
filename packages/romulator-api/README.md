# Romulator API

`@zthun/romulator-api` is the NestJS HTTP service behind Romulator. It discovers
systems and games in a game library, reads metadata and job records, serves
media, and persists settings as JSON. It uses the filesystem for storage.

The service listens on port `3000`, uses the `/api` prefix, and serves
[interactive API documentation](http://localhost:3000/api/docs).

## Run the Service

Set the games directory in the [configuration file](#configure-the-library)
before starting the service. With Node.js 24 or newer, install the published
package and run its executable.

```sh
npm install --global @zthun/romulator-api
romulator-api
```

To run the published container instead, mount your games directory and a
persistent settings and jobs directory.

```sh
docker run --rm \
  --publish 127.0.0.1:3000:3000 \
  --volume "${HOME}/Games:/root/Games" \
  --volume "${HOME}/.zthunworks/romulator:/root/.zthunworks/romulator" \
  zthun/romulator-api
```

For local development, install dependencies from the repository root and start
the API in watch mode. The
[repository’s Compose setup](../../README.md#local-development) can also run the
API alongside the web app.

```sh
yarn install
yarn workspace @zthun/romulator-api debug
```

## Configure the Library

Create `~/.zthunworks/romulator/configs/games.json` if it is missing and set
`gamesFolder` to the path of your game library. The service needs an explicit
path to index the intended library.

```json
{
  "gamesFolder": "${HOME}/Games"
}
```

The API expands environment tokens in the path. Paths refer to the account and
filesystem running the server. For the container commands above, set
`gamesFolder` to `/root/Games` in the mounted configuration file. The API reads
job records with the `.rjb` extension from `~/.zthunworks/romulator/jobs/`.

Change the game library directory in the web app under **Settings → Game
Settings**, or send a PATCH request.

```sh
curl --fail --request PATCH http://localhost:3000/api/configs/games \
  --header 'Content-Type: application/json' \
  --data '{"contents":{"gamesFolder":"/path/to/games"}}'
```

Put game files directly in folders named for their
[supported system IDs](../romulator-client/src/system/system-id.mts). For
example, this library contains an NES game with a separate cover image.

```text
Games/
├── nes/
│   └── Example.nes
├── .info/
│   ├── systems.json
│   └── nes.json
└── .media/
    └── nes/
        ├── wheel.png
        └── covers/
            └── Example.png
```

- `.info/systems.json` describes systems and their recognized game file
  extensions. For the example above, it could contain
  `[{"id":"nes","name":"Nintendo Entertainment System","extensions":[".nes"]}]`.
  The default extension list includes `.zip` and `.7z`.
- `.info/<system>.json` contains game metadata. Each entry’s `path` is resolved
  against the system directory, for example
  `[{"path":"Example.nes","name":"Example"}]` in `.info/nes.json`.
- Media lives under `.media/<system>/<type>.<ext>` for systems and
  `.media/<system>/<type>/<game>.<ext>` for games. Use the game file’s base name
  with the asset’s extension. See the
  [media categories](../romulator-client/src/media/README.md#exports) for the
  supported `<type>` values.

## Verify the Service

```sh
curl --fail --include http://localhost:3000/api/configs/games
```

A running service responds with HTTP `200 OK` and a JSON settings record with
`"id": "games"` and the saved configuration in `contents`.

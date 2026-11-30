# Romulator Web

`@zthun/romulator-web` is the React interface for browsing systems, games, and
media, viewing job status, and changing Romulator settings. It requires the
[Romulator API](../romulator-api/README.md).

## Run from Source

From the repository root, install dependencies and start the Vite server.

```sh
yarn install
yarn workspace @zthun/romulator-web start
```

Open [Romulator on port 5173](http://localhost:5173). Run the API on port `3000`
in a separate terminal, or use the
[repository’s Compose setup](../../README.md#local-development) to run both.

## Serve a Build

Run `yarn build` from the repository root and serve
`packages/romulator-web/dist/` as the web server’s document root. The published
npm package also contains the built site.

```sh
npm install --global @zthun/romulator-web
printf '%s\n' "$(npm root --global)/@zthun/romulator-web/dist"
```

The published container serves the site on port `80` with NGINX.

```sh
docker run --rm --publish 127.0.0.1:5173:80 zthun/romulator-web
```

Open [Romulator on port 5173](http://localhost:5173).

## API Address

The frontend sends requests directly from the browser to
`http://localhost:3000/api`. Here, `localhost` is the machine running the
browser. To use a different backend address, change
[the default API URL](./src/environment/environment.mts) and rebuild the web
app.

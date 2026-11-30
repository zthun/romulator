# Romulator Client

`@zthun/romulator-client` provides the shared TypeScript models, builders, and
type guards used by the Romulator API and web app. Use it to read or construct
Romulator records in Node.js or in a browser. The package includes TypeScript
declarations and publishes ESM and CommonJS entry points. Supported runtimes
need `structuredClone` for builders that copy records.

## Installation

```sh
npm install @zthun/romulator-client
```

## Features

| Feature                                 | Description                                                       |
| --------------------------------------- | ----------------------------------------------------------------- |
| [Configuration](./src/config/README.md) | Describe settings and their editable fields.                      |
| [Game](./src/game/README.md)            | Build game records and apply descriptive metadata.                |
| [Job](./src/job/README.md)              | Represent job status, progress, and input.                        |
| [Media](./src/media/README.md)          | Identify assets and derive media records from file paths.         |
| [Players](./src/players/README.md)      | Build and format supported player ranges.                         |
| [System](./src/system/README.md)        | Describe systems, classifications, and supported file extensions. |

## Example

Build a game record and format its supported player count.

```ts
import {
  ZRomulatorGameBuilder,
  ZRomulatorPlayersBuilder,
  ZRomulatorPlayersSerialize,
  ZRomulatorSystemId,
} from "@zthun/romulator-client";

const players = new ZRomulatorPlayersBuilder().twoPlayer().build();

const game = new ZRomulatorGameBuilder()
  .id("nes-example")
  .system(ZRomulatorSystemId.Nintendo)
  .file("/games/nes/Example.nes")
  .name("Example")
  .players(players)
  .build();

new ZRomulatorPlayersSerialize().serialize(game.players); // "1-2"
```

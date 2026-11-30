# Configuration

Describe settings records and their editable fields. Use the game settings
builder to construct the payload that selects the game library directory.

## Exports

| Export                                                         | Kind      | Description                                                              |
| -------------------------------------------------------------- | --------- | ------------------------------------------------------------------------ |
| [`IZRomulatorConfig`](./config.mts)                            | Interface | Settings record with display metadata, file path, and optional contents. |
| [`ZRomulatorConfigId`](./config.mts)                           | Enum      | Identifiers reserved for settings groups.                                |
| [`ZRomulatorConfigBuilder`](./config.mts)                      | Class     | Builds a settings record.                                                |
| [`IZRomulatorConfigGames`](./config-games.mts)                 | Interface | Values stored for the game library.                                      |
| [`ZRomulatorConfigGamesBuilder`](./config-games.mts)           | Class     | Builds and merges game settings values.                                  |
| [`ZRomulatorConfigGamesMetadata`](./config-games-metadata.mts) | Class     | Defines the editable games folder field and its fallback.                |

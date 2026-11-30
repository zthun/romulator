# Players

Represent the supported minimum and maximum player counts. Use the serializer to
display equal bounds as a single count and different bounds as a range.

## Exports

| Export                                                  | Kind      | Description                                                   |
| ------------------------------------------------------- | --------- | ------------------------------------------------------------- |
| [`IZRomulatorPlayers`](./players.mts)                   | Interface | The minimum and maximum player counts.                        |
| [`ZRomulatorPlayersBuilder`](./players.mts)             | Class     | Builds player ranges and applies common player count presets. |
| [`ZRomulatorPlayersSerialize`](./players-serialize.mts) | Class     | Formats a count or range for display.                         |

# Media

Identify game and system assets such as covers, screenshots, and logos. Use the
builder to derive a media identifier and category from the library’s file
layout.

## Exports

| Export                                          | Kind       | Description                                                |
| ----------------------------------------------- | ---------- | ---------------------------------------------------------- |
| [`IZRomulatorMedia`](./media.mts)               | Interface  | A media record with its category, file name, and location. |
| [`ZRomulatorMediaBuilder`](./media.mts)         | Class      | Builds media records from fields or recognized file paths. |
| [`ZRomulatorGameMediaType`](./media-type.mts)   | Enum       | Media categories for games.                                |
| [`ZRomulatorSystemMediaType`](./media-type.mts) | Enum       | Media categories for systems.                              |
| [`ZRomulatorMediaType`](./media-type.mts)       | Type alias | Union of game and system media categories.                 |
| [`isGameMediaType`](./media-type.mts)           | Function   | Checks whether a value is a game media category.           |
| [`isSystemMediaType`](./media-type.mts)         | Function   | Checks whether a value is a system media category.         |
| [`isMediaType`](./media-type.mts)               | Function   | Checks whether a value is a game or system media category. |

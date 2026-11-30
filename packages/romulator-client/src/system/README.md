# System

Describe systems detected in the game library, including their directory
identifiers, hardware, media formats, and supported file extensions.

## Exports

| Export                                                          | Kind      | Description                                                    |
| --------------------------------------------------------------- | --------- | -------------------------------------------------------------- |
| [`IZRomulatorSystem`](./system.mts)                             | Interface | A system record with file extensions and descriptive metadata. |
| [`ZRomulatorSystemBuilder`](./system.mts)                       | Class     | Builds a system record from fields or parsed metadata.         |
| [`ZRomulatorSystemId`](./system-id.mts)                         | Enum      | Supported system directory identifiers.                        |
| [`isSystemId`](./system-id.mts)                                 | Function  | Checks whether a value is a supported system identifier.       |
| [`ZRomulatorSystemContentType`](./system-content-type.mts)      | Enum      | Digital content classifications for a system.                  |
| [`isSystemContentType`](./system-content-type.mts)              | Function  | Checks whether a value is a system content classification.     |
| [`ZRomulatorSystemHardwareType`](./system-hardware-type.mts)    | Enum      | Hardware classifications for a system.                         |
| [`isSystemHardwareType`](./system-hardware-type.mts)            | Function  | Checks whether a value is a system hardware classification.    |
| [`ZRomulatorSystemMediaFormat`](./system-media-format-type.mts) | Enum      | Physical media formats for a system.                           |
| [`isSystemMediaFormat`](./system-media-format-type.mts)         | Function  | Checks whether a value is a system media format.               |

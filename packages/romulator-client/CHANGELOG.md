# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.20.5](https://github.com/zthun/romulator/compare/v1.20.4...v1.20.5) (2026-12-16)

**Note:** Version bump only for package @zthun/romulator-client

## [1.20.4](https://github.com/zthun/romulator/compare/v1.20.3...v1.20.4) (2026-11-30)

**Note:** Version bump only for package @zthun/romulator-client

## [1.20.3](https://github.com/zthun/romulator/compare/v1.20.2...v1.20.3) (2026-10-01)

**Note:** Version bump only for package @zthun/romulator-client

## [1.20.2](https://github.com/zthun/romulator/compare/v1.20.1...v1.20.2) (2026-08-26)

**Note:** Version bump only for package @zthun/romulator-client

## [1.20.1](https://github.com/zthun/romulator/compare/v1.20.0...v1.20.1) (2026-08-10)

**Note:** Version bump only for package @zthun/romulator-client

# [1.20.0](https://github.com/zthun/romulator/compare/v1.19.0...v1.20.0) (2026-04-26)

**Note:** Version bump only for package @zthun/romulator-client

# [1.19.0](https://github.com/zthun/romulator/compare/v1.18.5...v1.19.0) (2026-02-14)

### Features

- jobs can now have saved state ([cb21b17](https://github.com/zthun/romulator/commit/cb21b17960457ef4ff03f318bcbab69751580832))
- status describes the current running state of a job ([e44287f](https://github.com/zthun/romulator/commit/e44287f14cbe6ad8a66f8e401cb082a63e60de41))
- unknown job type is the null object pattern for a job type ([fe4e167](https://github.com/zthun/romulator/commit/fe4e16775cf43265d0ea8ef4323877968b8a065e))

## <small>1.18.5 (2026-02-01)</small>

- build: update outdated packages ([0bc5866](https://github.com/zthun/romulator/commit/0bc5866))
- build: update outdated packages ([8e93eae](https://github.com/zthun/romulator/commit/8e93eae))
- feat: it is possible now to detect whether a value represents a job type ([b093835](https://github.com/zthun/romulator/commit/b093835))
- feat: job describes a asynchronous operation in the romulator-api ([89c3dfc](https://github.com/zthun/romulator/commit/89c3dfc))
- feat: job has support for created ([5c64014](https://github.com/zthun/romulator/commit/5c64014))
- feat: jobs can be redacted before they are written ([637aa80](https://github.com/zthun/romulator/commit/637aa80))
- refactor: allow anything to go into the context ([324a544](https://github.com/zthun/romulator/commit/324a544))

## <small>1.18.4 (2026-01-31)</small>

- build: update outdated packages ([20afb96](https://github.com/zthun/romulator/commit/20afb96))

## [1.18.3](https://github.com/zthun/romulator/compare/v1.18.2...v1.18.3) (2026-01-04)

**Note:** Version bump only for package @zthun/romulator-client

## [1.18.2](https://github.com/zthun/romulator/compare/v1.18.1...v1.18.2) (2025-11-07)

**Note:** Version bump only for package @zthun/romulator-client

## [1.18.1](https://github.com/zthun/romulator/compare/v1.18.0...v1.18.1) (2025-10-30)

**Note:** Version bump only for package @zthun/romulator-client

## [1.17.0](https://github.com/zthun/romulator/compare/v1.16.0...v1.17.0) (2025-10-29)

### Features

- game builder now parses new fields ([b135470](https://github.com/zthun/romulator/commit/b135470854403ac711bbc36cfae8c453c3d6af99))
- players describes a player range ([0b4189f](https://github.com/zthun/romulator/commit/0b4189ff83e91d4fd405c07042b16c8e181692c1))
- players serialize converts a players structure into a string ([8adcd98](https://github.com/zthun/romulator/commit/8adcd98ad7b5164c1781a9039601ffa37bf33a14))

## [1.16.0](https://github.com/zthun/romulator/compare/v1.15.0...v1.16.0) (2025-10-28)

**Note:** Version bump only for package @zthun/romulator-client

## [1.15.0](https://github.com/zthun/romulator/compare/v1.14.1...v1.15.0) (2025-10-27)

**Note:** Version bump only for package @zthun/romulator-client

## [1.14.1](https://github.com/zthun/romulator/compare/v1.14.0...v1.14.1) (2025-10-26)

**Note:** Version bump only for package @zthun/romulator-client

## [1.14.0](https://github.com/zthun/romulator/compare/v1.13.0...v1.14.0) (2025-10-25)

### Features

- reduce media down to controller, picture, and wheel ([f4fdb85](https://github.com/zthun/romulator/commit/f4fdb8581c7a890653971b6033eb39cb04077d9b))

### Bug Fixes

- remove the fixed extensions for system media type ([fd8b7b6](https://github.com/zthun/romulator/commit/fd8b7b6a4e0462cab5072ae852c30dab531d7f24))

## [1.13.0](https://github.com/zthun/romulator/compare/v1.12.0...v1.13.0) (2025-10-25)

### Features

- the system builder now normalizes all extensions ([f1d36b5](https://github.com/zthun/romulator/commit/f1d36b5ede80a6b2236906cbec1401b605fc902a))

## [1.12.0](https://github.com/zthun/romulator/compare/v1.11.0...v1.12.0) (2025-10-25)

### Features

- classification types now support unknown ([d366ba3](https://github.com/zthun/romulator/commit/d366ba32d47cba6d372701e728965a74dda6c2fb))
- system builder can now parse the production years ([6db05a6](https://github.com/zthun/romulator/commit/6db05a68eb0fa4bf3d084a32e939bf57260fcbd3))
- system now parses the classification from systems.json ([3208350](https://github.com/zthun/romulator/commit/3208350e8f47fdc944607f1e0a46622ec9f46537))

## [1.11.0](https://github.com/zthun/romulator/compare/v1.10.0...v1.11.0) (2025-10-25)

### Features

- game can now parse an unknown object ([b02bd81](https://github.com/zthun/romulator/commit/b02bd81e160b9907fb87ded34a1e5997a880b3a8))

## [1.10.0](https://github.com/zthun/romulator/compare/v1.9.0...v1.10.0) (2025-10-23)

**Note:** Version bump only for package @zthun/romulator-client

## [1.8.0](https://github.com/zthun/romulator/compare/v1.7.1...v1.8.0) (2025-10-22)

### Features

- system builder can now add extensions ([9920831](https://github.com/zthun/romulator/commit/99208319e118993b144aaf82fbb3787348d49938))

## [1.7.1](https://github.com/zthun/romulator/compare/v1.7.0...v1.7.1) (2025-10-21)

**Note:** Version bump only for package @zthun/romulator-client

## [1.7.0](https://github.com/zthun/romulator/compare/v1.6.0...v1.7.0) (2025-10-21)

### Features

- system builder can now redact rogue properties ([eadba62](https://github.com/zthun/romulator/commit/eadba6256fe9186a2e2d0f071450a335e782b64b))

## [1.6.0](https://github.com/zthun/romulator/compare/v1.5.0...v1.6.0) (2025-10-20)

### Features

- add support for assign in the system builder ([106ef1d](https://github.com/zthun/romulator/commit/106ef1db3cd57b610f4b3ae0eb4058c53bf55117))
- expand system types ([575139d](https://github.com/zthun/romulator/commit/575139d67aa9e5694fcb6d1e88b9d33b647f7b43))

### Bug Fixes

- split media type from system to game ([0e8d3a4](https://github.com/zthun/romulator/commit/0e8d3a4ee01c987d6384e0bb30e1d50ede2549e5))

## [1.5.0](https://github.com/zthun/romulator/compare/v1.4.0...v1.5.0) (2025-10-14)

**Note:** Version bump only for package @zthun/romulator-client

## [1.4.0](https://github.com/zthun/romulator/compare/v1.3.5...v1.4.0) (2025-10-12)

**Note:** Version bump only for package @zthun/romulator-client

## [1.3.5](https://github.com/zthun/romulator/compare/v1.3.4...v1.3.5) (2025-10-04)

**Note:** Version bump only for package @zthun/romulator-client

## [1.3.4](https://github.com/zthun/romulator/compare/v1.3.3...v1.3.4) (2025-09-09)

**Note:** Version bump only for package @zthun/romulator-client

## [1.3.3](https://github.com/zthun/romulator/compare/v1.3.2...v1.3.3) (2025-09-06)

**Note:** Version bump only for package @zthun/romulator-client

## [1.3.2](https://github.com/zthun/romulator/compare/v1.3.1...v1.3.2) (2025-07-18)

**Note:** Version bump only for package @zthun/romulator-client

## [1.3.1](https://github.com/zthun/romulator/compare/v1.3.0...v1.3.1) (2025-07-01)

**Note:** Version bump only for package @zthun/romulator-client

## [1.3.0](https://github.com/zthun/romulator/compare/v1.2.0...v1.3.0) (2025-06-29)

### Features

- media model describes a media item for a system or game ([91a958e](https://github.com/zthun/romulator/commit/91a958ec6b6ca1a0ab6808145f534aa8e8033cf2))
- you can now determine if a system slug is a supported system ([2d74442](https://github.com/zthun/romulator/commit/2d7444286b408179e8bb511e5903d4c5998f783b))
- you can now figure out and retrieve media information from a file path ([1e311ba](https://github.com/zthun/romulator/commit/1e311bad76e5b5a6bfcaf6971520b8262e3f592c))

## [1.2.0](https://github.com/zthun/romulator/compare/v1.1.0...v1.2.0) (2025-06-22)

### Features

- media and game folder now have fallback values ([ec03c5a](https://github.com/zthun/romulator/commit/ec03c5acad22bff08a0c15d0544cc2435a07c0f6))

## 1.1.0 (2025-06-21)

### Features

- romulator client is a client app that defines models and services to connect to the romulator-api ([db02593](https://github.com/zthun/romulator/commit/db025938bc7335249a9c2f7443d9c685f04bb9d6))

# Changelog

## Unreleased

- Align the pinned spec with v0.15.0 and document `4XL` deprecation: the server runs it as `3XL` (128 threads). Preserve existing wire compatibility.

- **Breaking:** align query logs and cancellation with client specs v0.14.0.
  `SessionKind` now uses `HTTP` instead of the legacy `Http*` variants, and
  `cancelQuery(queryId)` no longer accepts a session ID. Query logs expose
  threads, nullable numeric fingerprint and session catalog/schema metadata;
  legacy cache counters are optional. Running queries retain top-level progress.

- Preserve split UTF-8 characters across NDJSON metadata, schema and row chunks without re-decoding buffered text.

- Fix package entry points to reference the compiled client and declarations.

- Add named and positional query bind values through `QueryRequest.params`.

### Features

- **api:** align query streaming, upload, upsert, and compute-size contracts with client specs v0.13.0

## [0.5.0](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.4.1...lakehouse-v0.5.0) (2026-12-06)


### Features

* **api:** align query logs and cancellation with spec v0.14.0 ([#31](https://github.com/altertable-ai/altertable-lakehouse-js/issues/31)) ([db7d595](https://github.com/altertable-ai/altertable-lakehouse-js/commit/db7d59565eeb0d8dd5d54397f873019271d438cf))


### Bug Fixes

* **query:** preserve UTF-8 across streamed NDJSON boundaries ([#29](https://github.com/altertable-ai/altertable-lakehouse-js/issues/29)) ([5e18ce8](https://github.com/altertable-ai/altertable-lakehouse-js/commit/5e18ce8af67e5562e77718f063c080c4ddd4c70a))

## [0.4.1](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.4.0...lakehouse-v0.4.1) (2026-10-12)


### Bug Fixes

* point package exports at compiled SDK files ([#27](https://github.com/altertable-ai/altertable-lakehouse-js/issues/27)) ([af29d2c](https://github.com/altertable-ai/altertable-lakehouse-js/commit/af29d2c7b6891bd22cba392e2a14fb77af12fb88))

## [0.4.0](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.3.0...lakehouse-v0.4.0) (2026-10-12)


### Features

* **api:** align with client specs v0.13.0 ([#23](https://github.com/altertable-ai/altertable-lakehouse-js/issues/23)) ([771bc89](https://github.com/altertable-ai/altertable-lakehouse-js/commit/771bc89ebdc2d13b3c757a6e067ab6e9d1e7f088))

## [0.3.0](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.2.2...lakehouse-v0.3.0) (2026-10-08)


### Features

* **query:** support bind parameters ([#24](https://github.com/altertable-ai/altertable-lakehouse-js/issues/24)) ([3a4fb98](https://github.com/altertable-ai/altertable-lakehouse-js/commit/3a4fb98bd265dea62c780fbdfa8536622062fe26))

## [0.2.2](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.2.1...lakehouse-v0.2.2) (2026-08-03)


### Bug Fixes

* **ci:** use npm runtime with trusted publishing support ([#17](https://github.com/altertable-ai/altertable-lakehouse-js/issues/17)) ([20b99d8](https://github.com/altertable-ai/altertable-lakehouse-js/commit/20b99d84da798ee83fdbd716eb3046be8e25dc64))
* **package:** add repository metadata for provenance ([#19](https://github.com/altertable-ai/altertable-lakehouse-js/issues/19)) ([6f0a06a](https://github.com/altertable-ai/altertable-lakehouse-js/commit/6f0a06a23af55917e7cc6ad3284dbe1c0a984539))
* render bug report runtime label ([#15](https://github.com/altertable-ai/altertable-lakehouse-js/issues/15)) ([4295a2e](https://github.com/altertable-ai/altertable-lakehouse-js/commit/4295a2ea382c87ccfe3cc9a7c1f1863dbef44560))

## [0.2.1](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.2.0...lakehouse-v0.2.1) (2026-06-30)


### Bug Fixes

* **api:** expose upsert API ([#6](https://github.com/altertable-ai/altertable-lakehouse-js/issues/6)) ([88e092d](https://github.com/altertable-ai/altertable-lakehouse-js/commit/88e092d160d720eaf2a2cda81fb5264a71fa64fc))
* **payload:** fix append payload ([#5](https://github.com/altertable-ai/altertable-lakehouse-js/issues/5)) ([ed373fb](https://github.com/altertable-ai/altertable-lakehouse-js/commit/ed373fba22f6b7fec13553cacd881bdb70b11134))

## [0.2.0](https://github.com/altertable-ai/altertable-lakehouse-js/compare/lakehouse-v0.1.0...lakehouse-v0.2.0) (2026-05-17)


### Features

* implement lakehouse client ([#2](https://github.com/altertable-ai/altertable-lakehouse-js/issues/2)) ([dcd4fb4](https://github.com/altertable-ai/altertable-lakehouse-js/commit/dcd4fb46251dfb9523d011fe17c2619d5949515c))

## 0.1.0

- add initial Altertable Lakehouse JS/TS client implementation
- add typed models, typed errors, auth resolution, and NDJSON query streaming
- pin specs submodule to `v0.10.0`

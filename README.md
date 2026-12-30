# Altertable Lakehouse JS/TS SDK

TypeScript-first client for the Altertable Lakehouse API.

## Installation

```bash
npm install @altertable/lakehouse
```

## Compute sizes

`3XL` is the largest supported compute size (128 threads). `4XL` is deprecated;
the server still accepts it and runs it as `3XL`. Existing requests keep their
wire value for compatibility. Prefer `3XL` for new requests.

## Configuration

```ts
import { AltertableLakehouseClient } from '@altertable/lakehouse';

const client = new AltertableLakehouseClient({
  username: process.env.ALTERTABLE_USERNAME,
  password: process.env.ALTERTABLE_PASSWORD,
  // or basicAuthToken: process.env.ALTERTABLE_BASIC_AUTH_TOKEN,
  userAgentSuffix: 'my-app/1.0.0',
});
```

The client defaults to `https://api.altertable.ai`, uses HTTP Basic auth, enables configurable retries, and uses a 60s default read timeout. Override `baseUrl`, `connectTimeoutMs`, `readTimeoutMs`, and `retryPolicy` when needed.

## Examples

### append

```ts
await client.append({
  catalog: 'memory',
  schema: 'main',
  table: 'events',
  body: { user_id: 1, action: 'signup' },
});

await client.append({
  catalog: 'memory',
  schema: 'main',
  table: 'events',
  body: [
    { user_id: 2, action: 'login' },
    { user_id: 3, action: 'purchase' },
  ],
});
```

### query (streamed)

```ts
const result = await client.query({
  statement: 'SELECT $min_age AS answer',
  params: { min_age: 25 },
});
console.log(result.metadata);
console.log(result.columns);
for await (const row of result.rows) {
  console.log(row);
}
```

### queryAll

```ts
const result = await client.queryAll({ statement: 'SELECT 42 AS answer' });
console.log(result.rows);
```

### getQuery

```ts
const log = await client.getQuery('123e4567-e89b-12d3-a456-426614174000');
console.log(log.percentage); // top-level progress while running; absent when finished
console.log(log.threads, log.session_catalog, log.session_schema);
```

Progress fields (`percentage`, `rows_processed`, `total_rows`) are present together
while running and omitted when finished or unavailable. A newly submitted query
may return 404 until its log is recorded; retry polling in that case.

### cancelQuery

Cancellation uses the query ID only; no session ID is required.

```ts
const cancelled = await client.cancelQuery(
  '123e4567-e89b-12d3-a456-426614174000',
);
console.log(cancelled);
```

### upsert

```ts
await client.upsert(
  {
    catalog: 'memory',
    schema: 'main',
    table: 'events',
    primary_key: 'account_id,event_id',
    cursor_field: 'updated_at,sequence',
  },
  'id,name\n1,Alice\n',
);
```

`primary_key` and `cursor_field` accept comma-separated composite columns. With
`cursor_field`, a matching row is updated only when its cursor is strictly
higher; composite cursors compare left-to-right and `null` is the lowest value.

### upload

```ts
await client.upload(
  { catalog: 'memory', schema: 'main', table: 'events', mode: 'create_append' },
  'id,name\n1,Alice\n',
);
```

`create_append` creates the table when it is missing and otherwise appends.

### validate

```ts
const validation = await client.validate({ statement: 'SELECT 1' });
console.log(validation.valid);
```

## Development

```bash
npm install
npm run lint
npm test
npm run build
```

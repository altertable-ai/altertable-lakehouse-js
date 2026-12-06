import assert from 'node:assert/strict';
import test from 'node:test';
import { AltertableLakehouseClient, type QueryLogResponse } from '../src/index.js';

// Typecheck the actual wire shape as well as preserving it at runtime.
const running: QueryLogResponse = {
  uuid: '03dc0291-ca25-439b-ab3c-4d76b6cd0892',
  start_time: '2026-10-21T12:47:00.38332771Z',
  end_time: null,
  duration_ms: null,
  query: 'SELECT count(*) FROM events',
  session_id: '01a15e80-2126-72b1-9293-3ad1199ea0b2',
  client_interface: 'HTTP',
  error: null,
  stats: { caching: { data_hits: 1, data_misses: 0, data_bytes_hits: 128, data_bytes_misses: 0 }, scan: null },
  threads: 32,
  fingerprint: 42,
  session_catalog: null,
  session_schema: 'main',
  requested_by: null,
  user_agent: null,
  visible: true,
  percentage: 30.001622776575903,
  rows_processed: 30000872,
  total_rows: 99997499,
};

for (const state of ['running', 'finished'] as const) {
  test(`getQuery preserves ${state} query-log fields`, async () => {
    const { percentage, rows_processed, total_rows, ...base } = running;
    const log: QueryLogResponse = state === 'running' ? running : {
      ...base, end_time: '2026-10-21T12:48:00Z', duration_ms: 60000,
      stats: null, fingerprint: null,
    };
    const client = new AltertableLakehouseClient({
      basicAuthToken: 'test-token',
      fetch: async (input, init) => {
        assert.equal(new URL(String(input)).pathname, `/query/${log.uuid}`);
        assert.equal(init?.method, 'GET');
        return Response.json(log);
      },
    });
    const result = await client.getQuery(log.uuid);
    assert.deepEqual(result, log);
    assert.equal('progress' in result, false);
    assert.equal('percentage' in result, state === 'running');
    assert.equal('rows_processed' in result, state === 'running');
    assert.equal('total_rows' in result, state === 'running');
  });
}

test('cancelQuery sends only the query ID, without a required session', async () => {
  const client = new AltertableLakehouseClient({
    basicAuthToken: 'test-token',
    fetch: async (input, init) => {
      const url = new URL(String(input));
      assert.equal(url.pathname, `/query/${running.uuid}`);
      assert.equal(url.search, '');
      assert.equal(init?.method, 'DELETE');
      assert.equal(init?.body, null);
      return Response.json({ cancelled: true, message: 'Query cancelled' });
    },
  });
  assert.deepEqual(await client.cancelQuery(running.uuid), { cancelled: true, message: 'Query cancelled' });
});

import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/server.js';

function startTestServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

test('GET / returns welcome message', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.message, 'CI/CD Node.js Practice API');
  } finally {
    server.close();
  }
});

test('GET /health returns ok status', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(body, { status: 'ok' });
  } finally {
    server.close();
  }
});

test('GET /deploy-check returns auto-deploy status', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/deploy-check`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.deployed, true);
    assert.equal(body.version, 'v2');
  } finally {
    server.close();
  }
});

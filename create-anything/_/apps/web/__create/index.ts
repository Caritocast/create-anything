import { AsyncLocalStorage } from 'node:async_hooks';
import nodeConsole from 'node:console';

console.log('[server] Starting initialization...');

import { Hono } from 'hono';
import { requestId } from 'hono/request-id';
import { contextStorage } from 'hono/context-storage';
import { createHonoServer } from 'react-router-hono-server/node';
import { serializeError } from 'serialize-error';
import { getHTMLForErrorPage } from './get-html-for-error-page';
import { API_BASENAME, api } from './route-builder';

console.log('[server] Imports successful');

const als = new AsyncLocalStorage<{ requestId: string }>();

// Override console to add request IDs
for (const method of ['log', 'info', 'warn', 'error', 'debug'] as const) {
  const original = nodeConsole[method].bind(console);

  console[method] = (...args: unknown[]) => {
    const store = als.getStore();
    const requestId = store?.requestId;
    if (requestId) {
      original(`[traceId:${requestId}]`, ...args);
    } else {
      original(...args);
    }
  };
}

// Create minimal app
const app = new Hono();

console.log('[server] Setting up middleware...');

app.use('*', requestId());
app.use('*', (c, next) => {
  const id = c.get('requestId');
  return als.run({ requestId: id }, () => next());
});

app.use(contextStorage());

// Error handler
app.onError((err, c) => {
  console.error('[server] Error handling request:', (err as Error)?.message);
  if (c.req.method !== 'GET') {
    return c.json(
      {
        error: 'An error occurred in your app',
        details: serializeError(err),
      },
      500
    );
  }
  return c.html(getHTMLForErrorPage(err), 200);
});

// Mount API routes
console.log('[server] Mounting API routes...');
app.route(API_BASENAME, api);

console.log('[server] Creating Hono server with React Router...');

// Create server without aggressive timeout
const server = await createHonoServer({
  app,
  defaultLogger: false,
});

console.log('[server] ✅ Server created successfully - listening on port 4000');
export default server;

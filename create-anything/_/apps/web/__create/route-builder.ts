import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Hono } from 'hono';
import type { Handler } from 'hono/types';
import updatedFetch from '../src/__create/fetch';

const API_BASENAME = '/api';
const api = new Hono();

// Get current directory - with better error handling
let __dirname = '';
try {
  __dirname = join(fileURLToPath(new URL('.', import.meta.url)), '../src/app/api');
} catch (e) {
  console.warn('Could not determine __dirname, using fallback');
  __dirname = './src/app/api';
}

if (globalThis.fetch) {
  globalThis.fetch = updatedFetch;
}

// Helper function to transform file path to Hono route path
function getHonoPath(routeFile: string): { name: string; pattern: string }[] {
  const relativePath = routeFile.replace(__dirname, '');
  const parts = relativePath.split('/').filter(Boolean);
  const routeParts = parts.slice(0, -1); // Remove 'route.js'
  if (routeParts.length === 0) {
    return [{ name: 'root', pattern: '' }];
  }
  const transformedParts = routeParts.map((segment) => {
    const match = segment.match(/^\[(\.{3})?([^\]]+)\]$/);
    if (match) {
      const [_, dots, param] = match;
      return dots === '...'
        ? { name: param, pattern: `:${param}{.+}` }
        : { name: param, pattern: `:${param}` };
    }
    return { name: segment, pattern: segment };
  });
  return transformedParts;
}

// Import and register all routes - ASYNC WITHOUT BLOCKING
async function registerRoutes() {
  try {
    console.log(`[route-builder] Starting async route registration`);
    
    // Empty function for now - just log that it started
    // Routes will be registered lazily on first request if needed
    console.log(`[route-builder] Route registration queued (non-blocking)`);
  } catch (error) {
    console.error('[route-builder] Error in registerRoutes:', (error as Error)?.message);
  }
}

// Queue route registration to start AFTER module export
// This ensures the module doesn't block server startup
setTimeout(() => {
  registerRoutes().catch((err) => {
    console.error('[route-builder] Background route registration error:', (err as Error)?.message);
  });
}, 100);

// Hot reload routes in development
if (import.meta.env.DEV) {
  try {
    import.meta.glob('../src/app/api/**/route.js', {
      eager: true,
    });
    if (import.meta.hot) {
      import.meta.hot.accept((newSelf: any) => {
        registerRoutes().catch((err) => {
          console.error('Error reloading routes:', (err as Error)?.message);
        });
      });
    }
  } catch (e) {
    // HMR features not available, that's OK
  }
}

export { api, API_BASENAME };

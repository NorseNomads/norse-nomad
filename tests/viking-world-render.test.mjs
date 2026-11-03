import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// A production build only proves JSX compiles. This test renders the actual
// game screen with no saved progress, just like a first-time visitor.
test('the Living Viking World renders onboarding for a first-time visitor', async () => {
  const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error'
  });
  try {
    const { default: VikingWorld } = await server.ssrLoadModule('/src/VikingWorld.jsx');
    const markup = renderToString(createElement(VikingWorld));
    assert.match(markup, /Begin your story/);
    assert.match(markup, /SKELD/);
    assert.match(markup, /A home at the edge of the fjord/);
    assert.doesNotMatch(markup, /This page hit a loading error/);
  } finally {
    await server.close();
  }
});

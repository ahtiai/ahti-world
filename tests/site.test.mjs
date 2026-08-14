import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const projectFile = (path) => new URL(`../${path}`, import.meta.url);
const readProjectFile = (path) => readFile(projectFile(path), 'utf8');

test('serves the approved title and minimal manifesto', async () => {
  const html = await readProjectFile('index.html');

  assert.match(html, /<title>Ahti's World<\/title>/);
  assert.match(html, /<meta name="description" content="Human first\. Always\.">/);
  assert.match(html, />HUMAN FIRST\. ALWAYS\.</);
});

test('links only the two live products', async () => {
  const html = await readProjectFile('index.html');

  assert.match(html, /<a class="product" href="https:\/\/www\.ahti\.at">/);
  assert.match(html, /<a class="product" href="https:\/\/www\.lfgo\.at">/);
  assert.match(html, /<div class="product product--soon">/);
  assert.doesNotMatch(html, /<a class="product product--soon"/);
});

test('renders the approved wordmark structure and twelve echoes', async () => {
  const html = await readProjectFile('index.html');

  assert.match(html, /class="ahti-world"/);
  assert.match(html, /class="ahti-world__globe"/);
  assert.equal((html.match(/class="ahti-world__echo"/g) ?? []).length, 12);
});

test('references local product marks and the site stylesheet', async () => {
  const html = await readProjectFile('index.html');

  assert.match(html, /href="\.\/styles\.css"/);
  assert.match(html, /src="\.\/assets\/ahti\.png"/);
  assert.match(html, /src="\.\/assets\/lfgoat\.png"/);
  assert.doesNotMatch(html, /<img[^>]+src="https?:/);
});

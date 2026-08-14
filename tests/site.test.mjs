import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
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

test('uses the approved type roles and mirror-sweep motion', async () => {
  const css = await readProjectFile('styles.css');

  assert.match(css, /font-family:\s*"Figtree"/);
  assert.match(css, /font-family:\s*"Kalam"/);
  assert.match(css, /@keyframes mirror-sweep/);
  assert.match(css, /animation-play-state:\s*paused\s*!important/);
});

test('keeps the page responsive and motion-safe', async () => {
  const css = await readProjectFile('styles.css');

  assert.match(css, /overflow-x:\s*clip/);
  assert.match(css, /@media\s*\(max-width:\s*520px\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('ships both product marks with the site', async () => {
  await access(projectFile('assets/ahti.png'));
  await access(projectFile('assets/lfgoat.png'));
});

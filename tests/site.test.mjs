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

test('places the manifesto between the ray stage and services', async () => {
  const html = await readProjectFile('index.html');
  const rays = html.indexOf('class="ahti-world"');
  const manifesto = html.indexOf('class="manifesto"');
  const products = html.indexOf('class="products"');

  assert.ok(rays > -1, 'ray stage is present');
  assert.ok(manifesto > rays, 'manifesto follows the ray stage');
  assert.ok(products > manifesto, 'services follow the manifesto');
  assert.doesNotMatch(html, /class="site-header/);
});

test('links the four live products in order before the coming-soon row', async () => {
  const html = await readProjectFile('index.html');
  const ahti = html.indexOf('<a class="product" href="https://www.ahti.at" target="_blank" rel="noopener noreferrer">');
  const lfgoat = html.indexOf('<a class="product" href="https://www.lfgo.at" target="_blank" rel="noopener noreferrer">');
  const marbles = html.indexOf('<a class="product" href="https://www.8billionmarbles.me" target="_blank" rel="noopener noreferrer">');
  const askAhti = html.indexOf('<a class="product" href="https://ask.ahti.at" target="_blank" rel="noopener noreferrer">');
  const soon = html.indexOf('<div class="product product--soon">');

  assert.ok(ahti > -1, 'Ahti link is present');
  assert.ok(lfgoat > ahti, 'Let\'s f*cking G.O.A.T. is the second row');
  assert.ok(marbles > lfgoat, '8 Billion Marbles is the third row');
  assert.ok(askAhti > marbles, 'Ask Ahti is the fourth row');
  assert.ok(soon > askAhti, 'Vibinglit.es follows the live products');
  assert.match(html, /<strong>Ask Ahti<\/strong><small>ask\.ahti\.at<\/small>/);
  assert.match(html, /<strong>8 Billion Marbles<\/strong><small>8billionmarbles\.me<\/small>/);
  assert.doesNotMatch(html, /<a class="product product--soon"/);
});

test('ends with the interactive copyright and value-delivered footer', async () => {
  const html = await readProjectFile('index.html');
  const footer = html.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/)?.[1];

  assert.ok(footer, 'footer is present');
  assert.match(footer, /<abbr[^>]+aria-label="Always Human-first Technological Improvement"[^>]+tabindex="0"/);
  assert.match(footer, /class="footer-company__short"[^>]*>Ahti</);
  assert.match(footer, /class="footer-company__full"[^>]*>Always Human-first Technological Improvement</);
  assert.match(footer, /Value delivered by 🧠 and 🤖 from/);
  assert.match(footer, /<a class="footer-location" href="https:\/\/yle\.fi\/a\/20-83945" target="_blank" rel="noopener noreferrer"[^>]*>/);
  assert.match(footer, /class="footer-location__default"[^>]*>Wien 🇦🇹</);
  assert.match(footer, /class="footer-location__reveal"[^>]*>Athens of 🇫🇮</);
  assert.equal((footer.match(/<a\b/g) ?? []).length, 1);
  assert.doesNotMatch(footer, /<nav\b/);
});

test('reveals both footer alternatives on hover and keyboard focus', async () => {
  const css = await readProjectFile('styles.css');

  assert.match(css, /\.footer-company:is\(:hover, :focus-visible\) \.footer-company__short/);
  assert.match(css, /\.footer-company:is\(:hover, :focus-visible\) \.footer-company__full/);
  assert.match(css, /\.footer-location:is\(:hover, :focus-visible\) \.footer-location__default/);
  assert.match(css, /\.footer-location:is\(:hover, :focus-visible\) \.footer-location__reveal/);
});

test('ships one-shot page audio with an accessible sound control', async () => {
  const html = await readProjectFile('index.html');

  assert.match(html, /<audio[^>]+src="\.\/assets\/game-show-grind\.mp3"[^>]+autoplay/);
  assert.doesNotMatch(html, /<audio[^>]+loop/);
  assert.match(html, /<button[^>]+class="sound-toggle"[^>]+aria-label="Mute sound"/);
  assert.match(html, /<script type="module" src="\.\/audio\.js"><\/script>/);
  await access(projectFile('assets/game-show-grind.mp3'));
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
  assert.match(html, /src="\.\/assets\/8billionmarbles\.png"/);
  assert.match(html, /src="\.\/assets\/askahti\.png"/);
  assert.match(html, /src="\.\/assets\/vibinglites\.png"/);
  assert.doesNotMatch(html, /<img[^>]+src="https?:/);
});

test('uses the approved type roles and mirror-sweep motion', async () => {
  const css = await readProjectFile('styles.css');

  assert.match(css, /font-family:\s*"Figtree"/);
  assert.match(css, /font-family:\s*"Kalam"/);
  assert.match(css, /@keyframes mirror-sweep/);
  assert.doesNotMatch(css, /animation-play-state:\s*paused/);
  assert.doesNotMatch(css, /filter:\s*blur\(/);
});

test('caps the ray and manifesto sections within the first viewport', async () => {
  const css = await readProjectFile('styles.css');

  assert.match(css, /\.ahti-world\s*\{[^}]*height:\s*70svh/s);
  assert.match(css, /\.ahti-world\s*\{[^}]*max-height:\s*70svh/s);
  assert.match(css, /\.manifesto\s*\{[^}]*height:\s*15svh/s);
});

test('keeps the page responsive and motion-safe', async () => {
  const css = await readProjectFile('styles.css');

  assert.match(css, /overflow-x:\s*clip/);
  assert.match(css, /@media\s*\(max-width:\s*520px\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('ships all product marks with the site', async () => {
  await access(projectFile('assets/ahti.png'));
  await access(projectFile('assets/lfgoat.png'));
  await access(projectFile('assets/8billionmarbles.png'));
  await access(projectFile('assets/askahti.png'));
  await access(projectFile('assets/vibinglites.png'));
});

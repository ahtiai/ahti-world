import assert from 'node:assert/strict';
import test from 'node:test';

let setupAudioControl;

try {
  ({ setupAudioControl } = await import('../audio.js'));
} catch {
  setupAudioControl = undefined;
}

class FakeAudio extends EventTarget {
  constructor(playResults = ['resolve']) {
    super();
    this.currentTime = 0;
    this.ended = false;
    this.muted = false;
    this.paused = true;
    this.playCalls = 0;
    this.playResults = playResults;
  }

  play() {
    const result = this.playResults[this.playCalls] ?? 'resolve';
    this.playCalls += 1;
    if (result === 'reject') {
      return Promise.reject(new Error('NotAllowedError'));
    }

    return Promise.resolve().then(() => {
      this.paused = false;
      this.ended = false;
    });
  }
}

class FakeButton extends EventTarget {
  constructor() {
    super();
    this.dataset = {};
    this.attributes = new Map();
  }

  click() {
    this.dispatchEvent(new Event('click'));
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  removeAttribute(name) {
    this.attributes.delete(name);
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }
}

const makeControl = (playResults) => {
  assert.equal(typeof setupAudioControl, 'function', 'audio control module exports setupAudioControl');
  const audio = new FakeAudio(playResults);
  const button = new FakeButton();
  const control = setupAudioControl(audio, button);
  return { audio, button, control };
};

test('successful autoplay exposes a mute control', async () => {
  const { audio, button, control } = makeControl();

  await control.ready;

  assert.equal(audio.playCalls, 1);
  assert.equal(button.dataset.state, 'playing');
  assert.equal(button.getAttribute('aria-label'), 'Mute sound');
});

test('blocked autoplay turns the control into a play affordance', async () => {
  const { audio, button, control } = makeControl(['reject', 'resolve']);

  await control.ready;
  assert.equal(button.dataset.state, 'stopped');
  assert.equal(button.getAttribute('aria-label'), 'Play sound');

  button.click();
  await control.pending();
  assert.equal(audio.playCalls, 2);
  assert.equal(button.dataset.state, 'playing');
});

test('the control toggles mute without restarting playback', async () => {
  const { audio, button, control } = makeControl();
  await control.ready;

  button.click();
  assert.equal(audio.muted, true);
  assert.equal(audio.playCalls, 1);
  assert.equal(button.dataset.state, 'muted');
  assert.equal(button.getAttribute('aria-label'), 'Unmute sound');

  button.click();
  assert.equal(audio.muted, false);
  assert.equal(button.dataset.state, 'playing');
});

test('ended audio stays stopped and can be explicitly replayed', async () => {
  const { audio, button, control } = makeControl();
  await control.ready;

  audio.ended = true;
  audio.paused = true;
  audio.currentTime = 15;
  audio.dispatchEvent(new Event('ended'));

  assert.equal(button.dataset.state, 'stopped');
  assert.equal(button.getAttribute('aria-label'), 'Play sound');

  button.click();
  await control.pending();
  assert.equal(audio.currentTime, 0);
  assert.equal(audio.playCalls, 2);
});

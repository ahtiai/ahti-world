const labels = {
  muted: "Unmute sound",
  playing: "Mute sound",
  stopped: "Play sound",
};

export function setupAudioControl(audio, button) {
  let pendingPlay = Promise.resolve();

  const setState = (state) => {
    button.dataset.state = state;
    button.setAttribute("aria-label", labels[state]);
    button.setAttribute("title", labels[state]);

    if (state === "stopped") {
      button.removeAttribute("aria-pressed");
    } else {
      button.setAttribute("aria-pressed", String(state === "muted"));
    }
  };

  const start = () => {
    if (audio.ended) {
      audio.currentTime = 0;
    }

    audio.muted = false;

    try {
      pendingPlay = Promise.resolve(audio.play())
        .then(() => setState("playing"))
        .catch(() => setState("stopped"));
    } catch {
      setState("stopped");
      pendingPlay = Promise.resolve();
    }

    return pendingPlay;
  };

  button.addEventListener("click", () => {
    if (audio.paused || audio.ended || button.dataset.state === "stopped") {
      start();
      return;
    }

    audio.muted = !audio.muted;
    setState(audio.muted ? "muted" : "playing");
  });

  audio.addEventListener("ended", () => setState("stopped"));

  const ready = start();
  return { ready, pending: () => pendingPlay };
}

if (typeof document !== "undefined") {
  const audio = document.querySelector(".page-audio");
  const button = document.querySelector(".sound-toggle");

  if (audio && button) {
    setupAudioControl(audio, button);
  }
}

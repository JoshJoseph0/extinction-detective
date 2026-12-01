export function playStartupAudio() {
  const welcome = new Audio("/audio/bootaudio/Welcome Investigator.mp3");
  welcome.preload = "auto";
  let played = false;
  let pending = false;
  let disposed = false;

  function removePlaybackListeners() {
    window.removeEventListener("pointerdown", playWelcome, true);
    window.removeEventListener("keydown", playWelcome, true);
  }

  async function playWelcome() {
    if (played || pending || disposed) return;
    pending = true;
    try {
      await welcome.play();
      if (disposed) {
        welcome.pause();
        return;
      }
      played = true;
      removePlaybackListeners();
    } catch {
      // Browsers may require a user gesture before allowing sound.
    } finally {
      pending = false;
    }
  }

  window.addEventListener("pointerdown", playWelcome, true);
  window.addEventListener("keydown", playWelcome, true);
  void playWelcome();

  return () => {
    disposed = true;
    removePlaybackListeners();
    welcome.pause();
    welcome.removeAttribute("src");
    welcome.load();
  };
}

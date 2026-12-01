<h1 aria-label="Welcome">
  <span class="feeds" aria-hidden="true"><i></i><i></i><i></i></span>
  <span class="word">WELCOME</span>
</h1>

<style>
  h1 {
    position: relative;
    display: flex;
    align-items: center;
    width: 9em;
    height: 1em;
    padding-left: 2em;
    margin: 0;
    font-family: var(--afterlight-display-font);
    font-size: clamp(1.4rem, 5.55cqh, 5.6vw);
    font-weight: 400;
    font-kerning: none;
    line-height: 1;
  }

  .feeds {
    position: absolute;
    top: 0.02em;
    left: 0.001em;
    width: 2.19em;
    display: grid;
    gap: 0.1em;
  }

  i {
    height: 0.24em;
    background: var(--afterlight-cream);
  }

  .word {
    position: relative;
    transform: translateY(0.05em);
  }
</style>

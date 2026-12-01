<script lang="ts">
  let { progress }: { progress: number } = $props();

  const checks = [
    "Checking system ........ OK",
    "Loading case archives ... OK",
    "Connecting to network ... OK",
    "Checking signal receiver ... OK",
    "Restoring investigator tools ... OK",
    "Starting workstation ...",
  ];
  const visibleChecks = $derived(Math.min(checks.length, 1 + Math.floor(progress * 9)));
  const loading = $derived(Math.round(Math.max(0, (progress - 0.55) / 0.45) * 100));
</script>

<section class="boot-terminal" aria-label="Afterlight startup terminal">
  <h1>AFTERLIGHT SYSTEMS <span>v1.04</span></h1>
  <p class="division">Your Space • Our Research</p>

  <ul aria-label="Startup checks">
    {#each checks as check, index (check)}
      <li class:pending={index >= visibleChecks}>&gt; {check}</li>
    {/each}
  </ul>

  <div class="loading" class:pending={progress < 0.55}>
    <p>Loading Afterlight System… {loading}%</p>
    <progress value={loading} max="100" aria-label="Loading Afterlight System"></progress>
  </div>
</section>

<style>
  .boot-terminal {
    position: absolute;
    inset: calc(3 * 100% / 18) auto auto 0;
    width: min(75%, 44rem);
    box-sizing: border-box;
    padding: clamp(0.75rem, 3vh, 1.5rem) clamp(0.75rem, 3.125vw, 3rem);
    border-block: 2px solid var(--afterlight-teal);
    border-right: 2px solid var(--afterlight-teal);
    background: var(--afterlight-charcoal);
    color: var(--afterlight-teal);
    font-size: clamp(0.7rem, 2.25vh, 1.05rem);
  }

  h1, p { margin: 0; }
  h1 {
    color: var(--afterlight-cream);
    font-family: var(--afterlight-display-font);
    font-size: 1.3em;
    font-weight: 400;
    font-kerning: none;
  }
  h1 span { font-family: "IBM Plex Mono", monospace; }
  .division { color: var(--afterlight-orange); }
  ul { list-style: none; padding: 0; margin: 0.9em 0; }
  li + li { margin-top: 0.28em; }
  .pending { visibility: hidden; }
  progress {
    display: block;
    width: min(100%, 18rem);
    height: 0.6em;
    margin-top: 0.55em;
    accent-color: var(--afterlight-teal);
  }
</style>

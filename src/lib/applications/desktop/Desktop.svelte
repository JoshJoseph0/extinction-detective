<script lang="ts">
  import DesktopIcon from "./DesktopIcon.svelte";
  import Taskbar from "./Taskbar.svelte";
  let { userNumber, onSignOut }: { userNumber: string; onSignOut: () => void } = $props();
  
  const apps = [
    { id: "mail", name: "Mail", symbol: "mail" },
    { id: "planet-scan", name: "Planet Scan", symbol: "scan" },
    { id: "messaging", name: "Survivor Messaging", symbol: "comms" },
  ] as const;

  function openApp(id: string) {
    console.log("Opening:", id);
  }
</script>

<main class="workstation">
  <header class="identity">
    <h1>AFTERLIGHT</h1>
    <p>Planetary Recovery Division</p>
  </header>

  <section class="applications" aria-labelledby="applications-title">
    <h2 id="applications-title">APPLICATIONS</h2>
    <ul>
      {#each apps as app (app.id)}
        <li>
          <DesktopIcon name={app.name} symbol={app.symbol} onOpen={() => openApp(app.id)} />
        </li>
      {/each}
    </ul>
  </section>

  <div class="sign-out">
    <DesktopIcon name="Sign Out" symbol="exit" onOpen={onSignOut} />
  </div>

  <div class="recovery-mark" aria-hidden="true">
    <span class="green"></span>
    <span class="orange"></span>
    <span class="teal"></span>
    <span class="plum"></span>
    <span class="lime"></span>
  </div>

  <Taskbar {userNumber} />
</main>

<style>
  .workstation {
    --afterlight-charcoal: #101114;
    --afterlight-cream: #e9e1c8;
    --afterlight-teal: #31979d;
    --afterlight-orange: #f5a43a;
    --afterlight-green: #016740;
    --afterlight-plum: #822052;
    --afterlight-lime: #8dbe43;
    --afterlight-utility-font: "IBM Plex Mono", monospace;
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: repeat(32, minmax(0, 1fr));
    grid-template-rows: repeat(18, minmax(0, 1fr));
    height: 100dvh;
    overflow: hidden;
    container-type: size;
    background: var(--afterlight-charcoal);
    color: var(--afterlight-teal);
    font: 400 clamp(0.75rem, 1.8vh, 1.125rem) / 1.4 var(--afterlight-utility-font);
  }

  .identity,
  .applications,
  .sign-out {
    z-index: 1;
    grid-column: 1 / 15;
  }

  .sign-out {
    grid-row: 15 / 17;
    align-self: end;
  }

  .identity {
    grid-row: 2 / 5;
    display: grid;
    align-content: start;
    gap: 0.3rem;
    padding-left: 6.25cqw;
  }

  .identity::before,
  .applications h2::before {
    position: absolute;
    left: 0;
    width: 5.6cqw;
    height: 0.2em;
    background: currentColor;
    content: "";
  }

  .identity::before {
    top: 7.5cqh;
    color: var(--afterlight-cream);
  }

  h1, h2 {
    margin: 0;
    color: var(--afterlight-cream);
    font-family: var(--afterlight-display-font);
    font-weight: 400;
    font-kerning: none;
    line-height: 1;
  }

  h1 { font-size: min(5.55cqh, 3.55cqw); }

  .identity p {
    margin: 0;
    color: var(--afterlight-orange);
    text-transform: uppercase;
  }

  .applications {
    grid-row: 6 / 16;
    display: grid;
    grid-template-rows: 1fr 9fr;
    min-width: 0;
  }

  .applications h2 {
    position: relative;
    padding-left: 6.25cqw;
    font-size: clamp(0.625rem, 2.1cqh, 1.25rem);
  }

  .applications h2::before { top: 0.36em; }

  ul {
    display: grid;
    grid-template-rows: repeat(9, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li { grid-row: span 2; }
  li + li { margin-top: 0; }
  li:nth-child(2) { grid-row: 4 / 6; }
  li:nth-child(3) { grid-row: 7 / 9; }

  .recovery-mark {
    grid-column: 16 / -1;
    grid-row: 3 / 17;
    display: grid;
    grid-template-rows: repeat(14, minmax(0, 1fr));
    grid-template-columns: repeat(17, minmax(0, 1fr));
    pointer-events: none;
  }

  .recovery-mark span { border-radius: 100vmax 0 0 100vmax; }
  .green  { grid-area: 1 / 11 / 3 / -1; background: var(--afterlight-green); }
  .orange { grid-area: 4 / 6 / 7 / -1; background: var(--afterlight-orange); }
  .teal   { grid-area: 8 / 1 / 10 / -1; background: var(--afterlight-teal); }
  .plum   { grid-area: 10 / 7 / 13 / -1; background: var(--afterlight-plum); }
  .lime   { grid-area: 14 / 12 / 15 / -1; background: var(--afterlight-lime); }
</style>

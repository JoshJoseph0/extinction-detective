<script lang="ts">
  import { onMount, tick } from "svelte";
  import { gsap } from "gsap";
  import DesktopBars from "#lib/animation/DesktopBars.svelte";
  let activeApp = $state<string | null>(null);
  let windowHost = $state<HTMLDivElement>()!;
  let bars: ReturnType<typeof DesktopBars> | undefined;
  let timeline: gsap.core.Timeline | undefined;
  let openingControl: HTMLElement | null = null;
  let disposed = false;
  const motion = { retreat: 0 };
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  import DesktopIcon from "./DesktopIcon.svelte";
  import Taskbar from "./Taskbar.svelte";
  import AppWindow from "./AppWindow.svelte";
  import Mail from "../comms/Mail.svelte";
  let { userNumber, onSignOut }: { userNumber: string; onSignOut: () => void } =
    $props();

  const apps = [
    { id: "mail", name: "Mail", symbol: "mail" },
    { id: "planet-scan", name: "Planet Scan", symbol: "scan" },
    { id: "messaging", name: "Survivor Messaging", symbol: "comms" },
  ] as const;

  async function openApp(id: string) {
    if (activeApp !== null) {
      if (activeApp === id) return;
      timeline?.kill();
      openingControl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      timeline = gsap.timeline({ onComplete: () => { void showApp(id); } });
      timeline.to(windowHost, { xPercent: 110, autoAlpha: 0, duration: reducedMotion() ? 0.01 : 0.18, ease: "power2.in" });
      return;
    }
    openingControl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    await showApp(id);
  }

  async function showApp(id: string) {
    activeApp = id;
    await tick();
    if (disposed || !windowHost) return;
    const reduce = reducedMotion();
    timeline?.kill();
    timeline = gsap.timeline({
      onUpdate: () => bars?.setProgress(motion.retreat),
      onComplete: () => windowHost.querySelector<HTMLButtonElement>(".window-header button")?.focus({ preventScroll: true }),
    });
    timeline
      .to(motion, { retreat: 1, duration: reduce ? 0.01 : 0.62, ease: "power2.inOut" }, 0)
      .fromTo(windowHost, { xPercent: reduce ? 0 : 110, y: reduce ? 0 : 48, autoAlpha: 0 },
        { xPercent: 0, autoAlpha: 1, duration: reduce ? 0.01 : 0.58, ease: "power3.out" }, reduce ? 0 : 0.06)
      .to(windowHost, { y: 0, duration: reduce ? 0.01 : 0.42, ease: "power2.out" }, reduce ? 0 : 0.22);
  }

  function closeApp() {
    timeline?.kill();
    const duration = reducedMotion() ? 0.01 : 0.4;
    timeline = gsap.timeline({
      onUpdate: () => bars?.setProgress(motion.retreat),
      onComplete: () => {
        activeApp = null;
        openingControl?.focus({ preventScroll: true });
      },
    });
    timeline.to(windowHost, { xPercent: 110, y: reducedMotion() ? 0 : 48, autoAlpha: 0, duration, ease: "power2.in" }, 0)
      .to(motion, { retreat: 0, duration, ease: "power2.inOut" }, 0);
  }

  function handleKey(event: KeyboardEvent) {
    if (event.key === "Escape" && !event.defaultPrevented && activeApp !== null) closeApp();
  }

  onMount(() => () => {
    disposed = true;
    timeline?.kill();
  });
</script>

<svelte:window onkeydown={handleKey} />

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
          <DesktopIcon
            name={app.name}
            symbol={app.symbol}
            onOpen={() => openApp(app.id)}
          />
        </li>
      {/each}
    </ul>
  </section>

  <DesktopBars bind:this={bars} />
  {#if activeApp !== null}
    <div class="window-stage" bind:this={windowHost}>
    <AppWindow
      title={apps.find((app) => app.id === activeApp)?.name ?? activeApp}
      onClose={closeApp}
    >
      {#if activeApp === 'mail'}
        <Mail />
      {:else}
        <p>Application is open</p>
      {/if}
    </AppWindow>
    </div>
  {/if}
  <Taskbar {onSignOut} />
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
    font: 400 clamp(0.75rem, 1.8vh, 1.125rem) / 1.4
      var(--afterlight-utility-font);
  }

  .identity,
  .applications {
    z-index: 1;
    grid-column: 1 / 15;
  }

  .window-stage {
    position: absolute;
    inset: 16.666cqh 0 16.666cqh 40.625cqw;
    z-index: 10;
    visibility: hidden;
    will-change: transform, opacity;
  }

  @media (max-width: 700px) {
    .window-stage { left: 6.25cqw; top: 22.22cqh; }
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

  h1,
  h2 {
    margin: 0;
    color: var(--afterlight-cream);
    font-family: var(--afterlight-display-font);
    font-weight: 400;
    font-kerning: none;
    line-height: 1;
  }

  h1 {
    font-size: min(5.55cqh, 3.55cqw);
  }

  .identity p {
    margin: 0;
    color: var(--afterlight-orange);
    text-transform: uppercase;
  }

  .applications {
    --desktop-icon-min-height: clamp(3.5rem, 8.33cqh, 6rem);
    width: min(100cqw, max(18rem, 34.375cqw));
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

  .applications h2::before {
    top: 0.36em;
  }

  ul {
    display: grid;
    grid-template-rows: repeat(9, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    grid-row: span 2;
  }
  li + li {
    margin-top: 0;
  }
  li:nth-child(2) {
    grid-row: 4 / 6;
  }
  li:nth-child(3) {
    grid-row: 7 / 9;
  }

</style>

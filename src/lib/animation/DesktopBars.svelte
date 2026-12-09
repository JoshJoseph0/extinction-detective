<script lang="ts">
  import { onMount } from "svelte";
  import type { Application, Graphics } from "pixi.js";

  const bars = [
    { color: "#016740", left: 25, top: 2, height: 2 },
    { color: "#f5a43a", left: 20, top: 5, height: 3 },
    { color: "#31979d", left: 15, top: 9, height: 2 },
    { color: "#822052", left: 21, top: 11, height: 3 },
    { color: "#8dbe43", left: 26, top: 15, height: 1 },
  ];
  let host: HTMLDivElement;
  let ready = $state(false);
  let progress = 0;
  let render: (() => void) | undefined;

  export function setProgress(value: number) {
    progress = value;
    host?.style.setProperty("--retreat", String(value));
    render?.();
  }

  onMount(() => {
    let disposed = false;
    let app: Application | undefined;
    let observer: ResizeObserver | undefined;

    async function initialize() {
      let renderer: Application | undefined;
      try {
        const { Application, Graphics } = await import("pixi.js");
        if (disposed) return;
        renderer = new Application();
        await renderer.init({
          preference: "webgl", backgroundAlpha: 0, autoStart: false,
          antialias: true, autoDensity: true,
          resolution: Math.min(window.devicePixelRatio, 2),
          width: Math.max(1, host.clientWidth), height: Math.max(1, host.clientHeight),
        });
        if (disposed) {
          renderer.destroy(true, { children: true });
          return;
        }
        app = renderer;
        const graphics: Graphics = app.stage.addChild(new Graphics());
        render = () => {
          if (!app) return;
          const { width, height } = app.screen;
          graphics.clear();
          bars.forEach((bar, index) => {
            const retreat = Math.min(1, Math.max(0, (progress - index * 0.035) / 0.86));
            const barHeight = height * bar.height / 18;
            const left = width * (bar.left / 32 + retreat * 0.42);
            if (left >= width) return;
            graphics.roundRect(left, height * bar.top / 18, width - left + barHeight, barHeight, barHeight / 2)
              .fill({ color: bar.color, alpha: 1 - retreat * 0.5 });
          });
          app.render();
        };
        host.append(app.canvas);
        observer = new ResizeObserver(() => {
          if (!app) return;
          app.renderer.resize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight));
          render?.();
        });
        observer.observe(host);
        render();
        ready = true;
      } catch {
        observer?.disconnect();
        if (renderer?.renderer) renderer.destroy(true, { children: true });
        app = undefined;
        render = undefined;
      }
    }
    void initialize();
    return () => {
      disposed = true;
      render = undefined;
      observer?.disconnect();
      app?.destroy(true, { children: true });
    };
  });
</script>

<div class="desktop-bars" bind:this={host} aria-hidden="true">
  {#if !ready}
    {#each bars as bar}
      <span style:background={bar.color} style:left={`${bar.left / 32 * 100}%`}
        style:top={`${bar.top / 18 * 100}%`} style:height={`${bar.height / 18 * 100}%`}></span>
    {/each}
  {/if}
</div>

<style>
  .desktop-bars { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .desktop-bars :global(canvas) { display: block; }
  span {
    position: absolute; right: -10%; border-radius: 100vmax 0 0 100vmax;
    transform: translateX(calc(var(--retreat, 0) * 100vw));
    opacity: calc(1 - var(--retreat, 0) * 0.5);
  }
</style>

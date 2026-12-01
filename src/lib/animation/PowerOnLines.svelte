<script lang="ts">
  import { onMount } from "svelte";
  import type { Application, Graphics } from "pixi.js";

  const strips = [
    { color: "#016740", column: 26 },
    { color: "#F5A43A", column: 22 },
    { color: "#31979D", column: 20 },
    { color: "#822052", column: 25 },
    { color: "#8DBE43", column: 23 },
    { color: "#BF2038", column: 24 },
  ];

  let host: HTMLDivElement;
  let ready = $state(false);
  let active = $state(false);
  let initialization: Promise<void> | undefined;
  let play: ((readout: (progress: number) => void, reveal: () => void, complete: () => void) => void) | undefined;
  let slide: ((from: number, to: number, width: () => number, update: (row: number) => void) => Promise<void>) | undefined;

  export async function slidePanel(from: number, to: number, width: () => number, update: (row: number) => void) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    await initialization;
    await slide?.(from, to, width, update);
  }

  export async function powerOn(readout: (progress: number) => void, reveal: () => void, complete: () => void) {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await initialization;
      if (play) {
        play(readout, reveal, complete);
        return;
      }
    }
    reveal();
    complete();
  }

  onMount(() => {
    let disposed = false;
    let app: Application | undefined;
    let graphics: Graphics;
    let observer: ResizeObserver | undefined;
    let stopAnimation: (() => void) | undefined;
    let panelOutline: { row: number; width: () => number } | undefined;
    const progress = { cover: 0, release: 0 };
    let phase: "idle" | "cover" | "release" = "idle";

    function draw() {
      if (!app) return;
      const { width, height } = app.screen;
      const rowHeight = height / 18;
      graphics.clear();

      if (phase === "cover") {
        const grid = graphics;
        for (let column = 1; column < 32; column++) {
          grid.rect(column * width / 32, 0, 1, height);
        }
        for (let row = 1; row < 18; row++) {
          grid.rect(0, row * rowHeight, width, 1);
        }
        grid.fill({ color: "#31979D", alpha: 0.18 });
      }

      strips.forEach(({ color, column }, index) => {
        const left = column * width / 32;
        const top = (4 + index * 2) * rowHeight;
        const band = height / strips.length;

        if (phase === "cover") {
          const sweep = Math.min(1, Math.max(0, (progress.cover - index * 0.035) / 0.825));
          const x = left * (1 - sweep);
          const y = top + (index * band - top) * sweep;
          const size = rowHeight + (band + 1 - rowHeight) * sweep;
          const radius = rowHeight * (1 - sweep) / 2;
          graphics.roundRect(x, y, width - x + radius, size, radius).fill(color);
          return;
        }

        graphics.roundRect(left, top, width - left + rowHeight / 2, rowHeight, rowHeight / 2).fill(color);
        if (phase !== "release") return;

        // Each scan slice clears at its own speed, with a short horizontal jump.
        for (let slice = 0; slice < 5; slice++) {
          const offset = ((index * 3 + slice * 2) % 7) * 0.035;
          const travel = Math.max(0, (progress.release - offset) / (1 - offset));
          const step = Math.floor(travel * 9) / 9;
          const x = width * (slice % 2 ? step : -step);
          const sliceHeight = band / 5;
          graphics.rect(x, index * band + slice * sliceHeight, width, sliceHeight + 1).fill(color);
        }
      });

      if (panelOutline) {
        const y = panelOutline.row * rowHeight;
        const panelHeight = 3 * rowHeight;
        const stroke = panelHeight / 30;
        const radius = (panelHeight - stroke) / 2;
        graphics
          .roundRect(-radius, y + stroke / 2, panelOutline.width() + radius - stroke / 2, panelHeight - stroke, radius)
          .stroke({ color: "#31979D", width: stroke, alignment: 0.5 });
      }

      app.render();
    }

    async function initialize() {
      try {
        const [{ Application, Graphics }, { gsap }] = await Promise.all([
          import("pixi.js"),
          import("gsap"),
        ]);
        if (disposed) return;
        const renderer = new Application();
        await renderer.init({
          preference: "webgl",
          backgroundAlpha: 0,
          autoStart: false,
          antialias: true,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio, 2),
          width: Math.max(1, host.clientWidth),
          height: Math.max(1, host.clientHeight),
        });
        if (disposed) {
          renderer.destroy(true, { children: true });
          return;
        }

        app = renderer;
        graphics = app.stage.addChild(new Graphics());
        host.append(app.canvas);
        observer = new ResizeObserver(() => {
          renderer.renderer.resize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight));
          draw();
        });
        observer.observe(host);
        draw();
        ready = true;

        slide = (from, to, width, update) => new Promise<void>((resolve) => {
          const outline = { row: from, width };
          panelOutline = outline;
          const repaint = () => {
            update(outline.row);
            draw();
          };
          repaint();
          const tween = gsap.to(outline, {
            row: to,
            duration: 0.46,
            ease: "power3.inOut",
            onUpdate: repaint,
            onComplete: () => {
              panelOutline = undefined;
              stopAnimation = undefined;
              draw();
              resolve();
            },
          });
          stopAnimation = () => {
            tween.kill();
            resolve();
          };
        });

        play = (readout, reveal, complete) => {
          active = true;
          phase = "cover";
          const timeline = gsap.timeline({
            onUpdate: draw,
            onComplete: () => {
              phase = "idle";
              active = false;
              stopAnimation = undefined;
              draw();
              complete();
            },
          });
          stopAnimation = () => timeline.kill();
          const boot = { progress: 0 };
          timeline
            .to(progress, { cover: 1, duration: 0.72, ease: "power2.inOut" })
            .call(() => readout(0))
            .to(boot, {
              progress: 1,
              duration: 2.6,
              ease: "none",
              onUpdate: () => readout(boot.progress),
            })
            .call(() => {
              phase = "release";
              reveal();
            })
            .to(progress, { release: 1, duration: 0.52, ease: "none" }, "+=0.08");
        };
      } catch {
        observer?.disconnect();
        app?.destroy(true, { children: true });
        app = undefined;
        ready = false;
      }
    }

    initialization = initialize();
    return () => {
      disposed = true;
      play = undefined;
      slide = undefined;
      stopAnimation?.();
      observer?.disconnect();
      app?.destroy(true, { children: true });
    };
  });
</script>

<div class="signal-lines" class:active bind:this={host} aria-hidden="true">
  {#if !ready}
    {#each strips as strip, index}
      <div
        class="fallback"
        style:background={strip.color}
        style:left={`${strip.column / 32 * 100}%`}
        style:top={`${(4 + index * 2) / 18 * 100}%`}
      ></div>
    {/each}
  {/if}
</div>

<style>
  .signal-lines {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }

  .signal-lines.active {
    z-index: 3;
  }

  .signal-lines :global(canvas) {
    display: block;
  }

  .fallback {
    position: absolute;
    right: 0;
    height: calc(100% / 18);
    border-radius: 100vmax 0 0 100vmax;
  }
</style>

<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    title,
    children,
    onClose,
  }: {
    title: string;
    children: Snippet;
    onClose: () => void;
  } = $props();
</script>

<section class="app-window">
  <header class="window-header">
    <h2>{title}</h2>
    <button type="button" onclick={onClose}>Close</button>
  </header>

  <div class="window-content">
    {@render children()}
  </div>
</section>

<style>
  .app-window {
    position: absolute;
    inset: 0;
    z-index: 10;

    display: flex;
    flex-direction: column;

    background: var(--afterlight-charcoal);
    color: var(--afterlight-cream);
    border: 1px solid var(--afterlight-teal);
  }

  .window-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    padding: 12px;
    background: var(--afterlight-teal);
    color: var(--afterlight-charcoal);
  }

  .window-header h2 {
    margin: 0;
    font: 400 1rem / 1.5 var(--afterlight-display-font);
    text-transform: uppercase;
  }

  .window-header button {
    min-height: 2.5rem;
    padding: 0.4rem 0.75rem;
    border: 1px solid currentColor;
    background: transparent;
    color: inherit;
    font: 400 0.6875rem / 1.5 var(--afterlight-utility-font);
    text-transform: uppercase;
  }

  .window-header button:hover,
  .window-header button:focus-visible {
    background: var(--afterlight-charcoal);
    color: var(--afterlight-cream);
  }

  .window-header button:focus-visible {
    outline: 2px solid var(--afterlight-orange);
    outline-offset: 3px;
  }

  .window-content {
    flex: 1;
    min-height: 0;
    padding: 20px;
    overflow: auto;
  }
</style>

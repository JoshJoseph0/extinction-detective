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

    background: #101114;
    color: #e9e1c8;
    border: 1px solid #31979d;
  }

  .window-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    padding: 12px;
    background: #31979d;
    color: #101114;
  }

  .window-header h2 {
    margin: 0;
  }

  .window-content {
    flex: 1;
    min-height: 0;
    padding: 20px;
    overflow: auto;
  }
</style>

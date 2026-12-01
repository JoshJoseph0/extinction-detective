<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import Button from "#lib/design-system/Button.svelte";
  import outline from "#lib/assets/brand/welcome/button-outline.svg?url";

  let { children, ...attributes }: HTMLButtonAttributes = $props();
</script>

<div class="edge-button" style:--button-outline={`url("${outline}")`}>
  <Button {...attributes}>{@render children?.()}</Button>
</div>

<style>
  .edge-button {
    width: min(100%, var(--panel-control-width, 100%));
    height: var(--action-height, 3.5rem);
  }

  .edge-button :global(button) {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    width: 100%;
    height: 100%;
    padding: 0 1rem 0 var(--action-inset, 1.25rem);
    border: 0;
    border-radius: 0 100vmax 100vmax 0;
    background: transparent;
    color: var(--afterlight-teal);
    font: inherit;
    font-weight: 500;
    text-align: left;
  }

  .edge-button :global(button)::after {
    position: absolute;
    inset: 0;
    background: var(--button-outline) left center / 100% 100% no-repeat;
    content: "";
    pointer-events: none;
  }

  .edge-button :global(button)::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: var(--afterlight-teal);
    opacity: 0.18;
    transform: translateX(-101%);
    transition: transform 180ms ease-out;
    content: "";
  }

  .edge-button :global(button:hover:not(:disabled))::before,
  .edge-button :global(button:focus-visible)::before {
    transform: translateX(0);
  }

  .edge-button :global(button:focus-visible) {
    outline: 2px solid var(--afterlight-orange);
    outline-offset: -4px;
  }

  .edge-button :global(button:disabled) {
    cursor: wait;
  }

  @media (prefers-reduced-motion: reduce) {
    .edge-button :global(button)::before {
      transition: none;
    }
  }
</style>

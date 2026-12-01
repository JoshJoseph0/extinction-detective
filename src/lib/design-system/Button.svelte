<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  let { children, type = 'button', ...attributes }: HTMLButtonAttributes = $props();
</script>

<button {type} {...attributes}>
  {@render children?.()}
</button>
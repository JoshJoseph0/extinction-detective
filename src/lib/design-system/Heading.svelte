<script lang="ts">
  import type { Snippet } from 'svelte';

  let { level = 2, children }: { level?: 1 | 2 | 3 | 4 | 5 | 6; children: Snippet } = $props();
</script>

<svelte:element this={`h${level}`}>
  {@render children()}
</svelte:element>
<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  let { value = $bindable(), ...attributes }: HTMLInputAttributes = $props();
</script>

<input {...attributes} bind:value />
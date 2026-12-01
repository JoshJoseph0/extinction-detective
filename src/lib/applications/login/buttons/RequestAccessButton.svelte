<script lang="ts">
  import EdgeButton from "./EdgeButton.svelte";

  let { busy }: { busy: boolean } = $props();
</script>

<EdgeButton type="submit" disabled={busy}>{busy ? 'REQUESTING…' : 'REQUEST ACCESS'}</EdgeButton>

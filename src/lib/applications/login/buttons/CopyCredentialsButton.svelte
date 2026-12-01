<script lang="ts">
  import EdgeButton from "./EdgeButton.svelte";

  let { onclick, copied }: { onclick: () => void; copied: boolean } = $props();
</script>

<EdgeButton {onclick}>{copied ? 'COPIED' : 'COPY CREDENTIALS'}</EdgeButton>

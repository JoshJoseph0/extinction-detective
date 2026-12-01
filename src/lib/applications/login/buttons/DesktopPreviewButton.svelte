<script lang="ts">
  import EdgeButton from "./EdgeButton.svelte";

  let { onclick }: { onclick: () => void } = $props();
</script>

<EdgeButton {onclick}>DESKTOP PREVIEW</EdgeButton>

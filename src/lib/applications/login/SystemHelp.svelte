<script lang="ts">
  import { dev } from "$app/env";
  import { goto } from "$app/navigation";
  import DesktopPreviewButton from "./buttons/DesktopPreviewButton.svelte";
  import ReturnToLoginButton from "./buttons/ReturnToLoginButton.svelte";

  let { onBack }: { onBack: () => void } = $props();
</script>

<section class="panel" aria-label="System help">
  <p>Enter your Afterlight email as your investigator ID. Use the access code issued with your credentials.</p>
  <p>First assignment? Return to login and select GET ACCESS to request investigator credentials.</p>
  <ReturnToLoginButton onclick={onBack} />
  {#if dev}
    <DesktopPreviewButton onclick={() => { void goto("/desktop?preview=1"); }} />
  {/if}
</section>

<style>
  .panel {
    display: grid;
    gap: 0.75rem;
  }

  p {
    margin: 0;
    padding-inline-start: var(--action-inset);
  }
</style>

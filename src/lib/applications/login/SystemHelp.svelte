<script lang="ts">
  import ReturnToLoginButton from "./buttons/ReturnToLoginButton.svelte";

  let { onBack }: { onBack: () => void } = $props();
</script>

<section class="panel" aria-label="System help">
  <p>Enter your Afterlight email as your investigator ID. Use the access code issued with your credentials.</p>
  <p>First assignment? Return to login and select GET ACCESS to request investigator credentials.</p>
  <ReturnToLoginButton onclick={onBack} />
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

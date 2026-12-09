<script lang="ts">
  let { onSignOut }: { onSignOut: () => void | Promise<void> } = $props();
  let busy = $state(false);
  let errorMessage = $state("");
  async function signOut() {
    if (busy) return;
    busy = true;
    errorMessage = "";
    try { await onSignOut(); }
    catch { errorMessage = "Could not sign out. Please try again."; }
    finally { busy = false; }
  }
  const now = new Date();
</script>

<footer class="taskbar">
  <button class="sign-out" type="button" onclick={signOut} disabled={busy}>
    {busy ? "Signing out…" : "Sign Out"}<span aria-hidden="true">↗</span>
  </button>
  {#if errorMessage}<p class="error" role="alert">{errorMessage}</p>{/if}
  <p class="date"><time datetime={now.toISOString()}>{now.toLocaleDateString()}</time></p>
  <p class="clock"><time datetime={now.toISOString()}>{now.toLocaleTimeString()}</time></p>
</footer>

<style>
  .taskbar {
    grid-area: 17 / 1 / -1 / -1;
    position: relative;
    z-index: 20;
    display: grid;
    grid-template-columns: repeat(32, minmax(0, 1fr));
    align-items: center;
    border-top: clamp(2px, 0.55cqh, 6px) solid var(--afterlight-teal);
    background: var(--afterlight-charcoal);
    color: var(--afterlight-teal);
    text-transform: uppercase;
  }

  p { margin: 0; }
  .sign-out {
    grid-column: 1 / 10;
    align-self: stretch;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0 1.5rem 0 6.25cqw;
    border: 0;
    border-right: 1px solid var(--afterlight-teal);
    background: transparent;
    color: inherit;
    font: inherit;
    text-transform: inherit;
    cursor: pointer;
    transition: background 160ms ease, color 160ms ease;
  }
  .sign-out:hover:not(:disabled) { background: var(--afterlight-teal); color: var(--afterlight-charcoal); }
  .sign-out:focus-visible { outline: 2px solid var(--afterlight-orange); outline-offset: -6px; }
  .sign-out:disabled { cursor: wait; }
  .error { position: absolute; bottom: 100%; left: 0; padding: 0.75rem; background: var(--afterlight-charcoal); color: var(--afterlight-orange); }
  .date { grid-column: 21 / 26; text-align: right; }
  .clock { grid-column: 26 / 31; text-align: right; }
  @media (max-width: 700px) {
    .sign-out { grid-column: 1 / 14; padding-right: 1rem; }
    .date { grid-column: 15 / 25; }
    .clock { grid-column: 25 / 32; }
  }
</style>

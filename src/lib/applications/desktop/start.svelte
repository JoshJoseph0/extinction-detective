<script lang="ts">
  let { onLogout, onSettings }: {
    onLogout: () => Promise<void>;
    onSettings: () => void;
  } = $props();
  let open = $state(false);
  let busy = $state(false);
  let errorMessage = $state("");
  let container: HTMLDivElement;
  let trigger: HTMLButtonElement;

  function closeOutside(event: PointerEvent) {
    if (open && event.target instanceof Node && !container.contains(event.target)) {
      open = false;
    }
  }

  function closeOnEscape(event: KeyboardEvent) {
    if (open && event.key === "Escape") {
      open = false;
      trigger.focus();
    }
  }

  async function logout() {
    if (busy) return;
    busy = true;
    errorMessage = "";
    try {
      await onLogout();
    } catch {
      errorMessage = "Could not log out. Please try again.";
    } finally {
      busy = false;
    }
  }
</script>

<svelte:window onpointerdown={closeOutside} onkeydown={closeOnEscape} />

<div class="start" bind:this={container}>
  <button
    type="button"
    class="start-trigger"
    bind:this={trigger}
    aria-expanded={open}
    aria-controls={open ? "start-menu" : undefined}
    onclick={() => (open = !open)}
  >click to start</button>

  {#if open}
    <section id="start-menu" class="start-panel" aria-label="Start menu">
      <button
        type="button"
        class="menu-item"
        title="Audio, accessibility, display settings and account management."
        onclick={() => { open = false; onSettings(); }}
        disabled={busy}
      >
        <img src="/images/icons/settings.svg" alt="" />
        <span>System Settings</span>
      </button>
      <button type="button" class="menu-item logout" onclick={logout} disabled={busy}>
        {busy ? "Logging out..." : "Log out"}
      </button>
      {#if errorMessage}
        <p role="alert">{errorMessage}</p>
      {/if}
    </section>
  {/if}
</div>

<style>
  .start { position: relative; }

  .start-trigger {
    padding: 8px 12px;
    color: #172030;
    background: #b1b1af;
    border: 3px outset #ddd;
    font: inherit;
  }

  .start-trigger[aria-expanded="true"] { border-style: inset; }

  .start-panel {
    position: absolute;
    z-index: 10;
    bottom: calc(100% + 12px);
    left: 0;
    width: min(240px, calc(100vw - 24px));
    padding: 6px;
    background: #b1b1af;
    color: #172030;
    border: 3px outset #ddd;
    box-shadow: 4px 4px 0 #0006;
  }

  .start-panel .menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 12px;
    text-align: left;
    color: inherit;
    background: transparent;
    border: 1px solid transparent;
    font: inherit;
  }

  .menu-item:hover:not(:disabled), .menu-item:focus-visible {
    background: #172030;
    color: #f8f0d4;
  }

  .menu-item:disabled { cursor: wait; }
  .menu-item img { width: 28px; height: 28px; }
  p { margin: 8px; color: #721212; }
</style>

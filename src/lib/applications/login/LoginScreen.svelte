<script lang="ts">
  import { tick } from "svelte";
  import { goto } from "$app/navigation";
  import { dev } from "$app/env";
  import { authClient } from "#lib/auth-client.ts";
  import BootSequence from "#lib/animation/BootSequence.svelte";
  import PowerOnLines from "#lib/animation/PowerOnLines.svelte";
  import panelOutline from "#lib/assets/brand/welcome/button-outline.svg?url";
  import AccessPanel from "./AccessPanel.svelte";
  import SystemHelp from "./SystemHelp.svelte";
  import WelcomeHeading from "./WelcomeHeading.svelte";
  import GetAccessButton from "./buttons/GetAccessButton.svelte";
  import GetHelpButton from "./buttons/GetHelpButton.svelte";
  import LogInButton from "./buttons/LogInButton.svelte";
  import PowerOnButton from "./buttons/PowerOnButton.svelte";

  let { requirePowerOn = false }: { requirePowerOn?: boolean } = $props();
  let powerOnComplete = $state(false);
  const powered = $derived(!requirePowerOn || powerOnComplete);
  let powering = $state(false);
  let bootProgress = $state<number>();
  let lines: ReturnType<typeof PowerOnLines> | undefined;
  let usernameInput = $state<HTMLInputElement>();
  let accessControl = $state<HTMLDivElement>();
  let helpControl = $state<HTMLDivElement>();
  let username = $state("");
  let accessCode = $state("");
  const panels = {
    access: { label: "GET ACCESS", row: 11 },
    help: { label: "GET HELP", row: 15 },
  };
  type Panel = keyof typeof panels;
  let panel = $state<Panel>();
  let sliding = $state(false);
  let titleRow = $state(0);
  let panelTitle = $state<HTMLHeadingElement>();
  let errorMessage = $state("");
  let loading = $state(false);

  function powerOn() {
    if (powering || !lines) return;
    powering = true;
    if (!document.fullscreenElement && document.fullscreenEnabled) {
      void document.documentElement.requestFullscreen().catch(() => {
        // Continue powering on when the browser declines fullscreen.
      });
    }
    lines.powerOn(
      (progress) => (bootProgress = progress),
      () => {
        bootProgress = undefined;
        powerOnComplete = true;
      },
      async () => {
        powering = false;
        await tick();
        usernameInput?.focus();
      },
    );
  }

  async function slidePanel(from: number, to: number) {
    titleRow = from;
    await tick();
    await lines?.slidePanel(from, to, () => panelTitle?.offsetWidth ?? 0, (row) => {
      titleRow = row;
    });
    titleRow = to;
  }

  async function openPanel(next: Panel) {
    if (sliding || loading) return;
    sliding = true;
    panel = next;
    await slidePanel(panels[next].row, 0);
    sliding = false;
    await tick();
    panelTitle?.focus();
  }

  async function closePanel() {
    if (!panel || sliding) return;
    const previous = panel;
    sliding = true;
    await slidePanel(0, panels[previous].row);
    panel = undefined;
    sliding = false;
    await tick();
    const previousControl = previous === "access" ? accessControl : helpControl;
    previousControl?.querySelector("button")?.focus();
  }


  async function login(event: SubmitEvent) {
    event.preventDefault();
    if (loading) return;

    loading = true;
    errorMessage = "";

    try {
      const { error } = await authClient.signIn.email({
        email: username.trim().toLowerCase(),
        password: accessCode.trim(),
      });

      if (error) {
        if (error.code === "INVALID_EMAIL_OR_PASSWORD" || error.status === 401) {
          errorMessage = "Invalid email or access code";
        } else if (error.status === 404) {
          errorMessage = dev
            ? "Login is unavailable at this address. Open http://localhost:5173 and try again."
            : "The login service is unavailable. Please try again later.";
        } else if (error.code === "INVALID_ORIGIN") {
          errorMessage = "This address is not configured for login. Open the app at its configured address and try again.";
        } else if (error.status === 429) {
          errorMessage = "Too many login attempts. Please wait a moment and try again.";
        } else {
          errorMessage = "Unable to complete login. Please try again later.";
        }
        return;
      }

      await goto("/desktop");
    } catch {
      errorMessage = "Unable to connect to Afterlight";
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head><title>Afterlight | Investigator Access</title></svelte:head>

<main class="workstation">
  <PowerOnLines bind:this={lines} />

  {#if bootProgress !== undefined}
    <div class="terminal-overlay">
      <BootSequence progress={bootProgress} />
    </div>
  {/if}

  <div class="interface" inert={powering}>
    {#if !panel}
      <header>
        <WelcomeHeading />
        <p>Planetary Recovery Division</p>
      </header>
    {/if}

    {#if !powered}
      <div class="power-control">
        <PowerOnButton onclick={powerOn} />
      </div>
    {:else if panel}
      <h1
        class="panel-title"
        class:sliding
        id="panel-title"
        tabindex="-1"
        bind:this={panelTitle}
        style:--title-row={titleRow}
        style:--panel-outline={`url("${panelOutline}")`}
      >{panels[panel].label}</h1>
      {#if !sliding}
        <section class="secondary-screen" aria-labelledby="panel-title">
          {#if panel === "help"}
            <SystemHelp onBack={closePanel} />
          {:else}
            <AccessPanel onBack={closePanel} />
          {/if}
        </section>
      {/if}
    {:else}
      <form onsubmit={login} aria-busy={loading}>
        <input
          id="username"
          aria-label="Investigator ID"
          placeholder="Enter investigator ID"
          bind:this={usernameInput}
          bind:value={username}
          autocomplete="username"
          autocapitalize="none"
          spellcheck={false}
          oninput={() => (errorMessage = "")}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? "login-error" : undefined}
          required
        />

        <input
          id="access-code"
          type="password"
          aria-label="Access code"
          placeholder="Enter your access code"
          bind:value={accessCode}
          autocomplete="current-password"
          oninput={() => (errorMessage = "")}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? "login-error" : undefined}
          required
        />

        {#if errorMessage}
          <p id="login-error" class="login-error" role="alert">{errorMessage}</p>
        {/if}

        <div class="actions">
          <LogInButton busy={loading} />
          <div bind:this={accessControl}><GetAccessButton onclick={() => openPanel("access")} /></div>
          <div bind:this={helpControl}><GetHelpButton onclick={() => openPanel("help")} /></div>
        </div>
      </form>
    {/if}
  </div>
</main>

<style>
  .workstation {
    --afterlight-charcoal: #101114;
    --afterlight-cream: #e9e1c8;
    --afterlight-teal: #31979d;
    --afterlight-orange: #f5a43a;
    --afterlight-error: #bf2038;
    position: relative;
    isolation: isolate;
    container-type: size;
    width: 100%;
    height: 100dvh;
    overflow: hidden;
    background: var(--afterlight-charcoal);
    color: var(--afterlight-teal);
    font-family: "IBM Plex Mono", monospace;
  }

  .interface {
    --row: calc(100cqh / 18);
    --action-height: calc(3 * var(--row));
    --action-inset: 3.125cqw;
    --action-width: max(28.125cqw, 11rem);
    position: absolute;
    inset: 0;
    z-index: 1;
    font-size: clamp(0.85rem, 2.96cqh, 1.35rem);
  }

  .terminal-overlay {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
  }


  header {
    position: absolute;
    top: var(--row);
    left: 0;
    color: var(--afterlight-cream);
  }

  header p {
    margin: 0;
    color: var(--afterlight-orange);
    font-size: clamp(0.65rem, 2cqh, 0.95rem);
    text-transform: uppercase;
  }

  form input {
    position: absolute;
    left: 0;
    width: 43.75cqw;
    height: var(--row);
    min-height: 1.65rem;
    padding: 0 1rem 0 6.25cqw;
    border: 0;
    border-radius: 0 100vmax 100vmax 0;
    background: black;
    color: var(--afterlight-teal);
    font-size: clamp(0.75rem, 2.2cqh, 1rem);
  }

  form input::placeholder {
    color: inherit;
    opacity: 1;
  }

  form input:focus-visible {
    outline: 2px solid var(--afterlight-teal);
    outline-offset: -2px;
  }

  form input[aria-invalid="true"] {
    box-shadow: inset 0 -2px var(--afterlight-error);
  }

  #username { top: calc(3 * var(--row)); }
  #access-code { top: calc(5 * var(--row)); }

  .actions,
  .power-control {
    position: absolute;
    top: calc(7 * var(--row));
    left: 0;
    display: grid;
    gap: var(--row);
    width: var(--action-width);
  }

  .panel-title {
    position: absolute;
    top: calc(var(--title-row) * var(--row));
    left: 0;
    display: flex;
    align-items: center;
    width: var(--action-width);
    height: var(--action-height);
    margin: 0;
    padding-left: var(--action-inset);
    background: var(--panel-outline) left center / 100% 100% no-repeat;
    font: inherit;
    font-weight: 500;
  }

  .panel-title.sliding {
    background: none;
  }

  .login-error {
    position: absolute;
    top: calc(6 * var(--row));
    left: 0;
    width: min(61cqw, 36rem);
    margin: 0;
    padding: 0.15rem 0.6rem;
    border-left: 3px solid var(--afterlight-error);
    color: var(--afterlight-orange);
    font-size: clamp(0.7rem, 1.8cqh, 0.95rem);
    line-height: 1.12;
  }

  .secondary-screen {
    position: absolute;
    top: calc(4 * var(--row));
    left: 0;
    width: min(56.25cqw, 42rem);
    max-height: calc(13 * var(--row));
    overflow: auto;
    font-size: 0.95rem;
    --panel-control-width: var(--action-width);
    animation: reveal-panel 240ms ease-out;
  }

  @keyframes reveal-panel {
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .secondary-screen { animation: none; }
  }

  @media (max-width: 600px) {
    form input { width: 60cqw; padding-left: 4cqw; }
    .secondary-screen { width: 73cqw; }
  }
</style>

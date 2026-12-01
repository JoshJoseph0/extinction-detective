<script>
  import { onMount } from "svelte";
  import { playStartupAudio } from "#lib/animation/startup.ts";
  import BootSequence from "#lib/animation/BootSequence.svelte";

  import LoginScreen from "#lib/applications/login/LoginScreen.svelte";

  let bootComplete = $state(false);
  let loginVisible = $state(false);

  onMount(playStartupAudio);
</script>

{#if loginVisible}
  <div class="login-reveal" class:transitioning={!bootComplete}>
    <LoginScreen />
  </div>
{/if}

{#if !bootComplete}
  <BootSequence
    onEnter={() => (loginVisible = true)}
    onComplete={() => (bootComplete = true)}
  />
{/if}

<style>
  .login-reveal {
    animation: enter-computer 1.6s cubic-bezier(0.45, 0, 0.2, 1) both;
  }

  .login-reveal.transitioning {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }

  @keyframes enter-computer {
    from { opacity: 0; transform: scale(0.94); }
    to { opacity: 1; transform: scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .login-reveal { animation: none; }
  }
</style>

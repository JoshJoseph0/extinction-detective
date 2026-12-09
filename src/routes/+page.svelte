<script>
  import { onMount } from "svelte";
  import { playStartupAudio } from "#lib/animation/startup.ts";
  import LoginScreen from "#lib/applications/login/LoginScreen.svelte";

  onMount(playStartupAudio);
</script>

<LoginScreen requirePowerOn />

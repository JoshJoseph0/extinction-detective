<script>
  import { onMount } from "svelte";
  import { playStartupAudio } from "#lib/animation/startup.ts";
  import LoginScreen from "#lib/applications/login/LoginScreen.svelte";

  onMount(playStartupAudio);
</script>

//this imports the onMount function from the svelte package, the
playStartupAudio function from the #lib/animation/startup.ts module, and the
LoginScreen component from the #lib/applications/login/LoginScreen.svelte module
<LoginScreen requirePowerOn />

<script lang="ts">
  import commsIcon from "#lib/assets/icons/comms.svg?url";
  import mailIcon from "#lib/assets/icons/mail.svg?url";
  import planetScanIcon from "#lib/assets/icons/planet-scan.svg?url";
  import DesktopIcon from "./DesktopIcon.svelte";
  let { userNumber } = $props();

  //all the apps that the user needs are stored in a list here
  const apps = [
    {
      id: "mail",
      name: "Mail",
      icon: mailIcon,
    },
    {
      id: "planet-scan",
      name: "Planet Scan",
      icon: planetScanIcon,
    },
    {
      id: "messaging",
      name: "Survivor Messaging",
      icon: commsIcon,
    },
  ];
  //for hover effect and going onto the app
  function openApp(id: string) {
    console.log("Opening:", id);
  }

  const now = new Date();
</script>

<main class="desktop">
  <header></header>
  <div class="desktop-icons">
    {#each apps as app (app.id)}
      <DesktopIcon
        name={app.name}
        icon={app.icon}
        onOpen={() => openApp(app.id)}
      />
    {/each}
  </div>
  <footer>
    <p><time datetime={now.toISOString()}>{now.toLocaleTimeString()}</time></p>
    <p>{now.toLocaleDateString()}</p>
  </footer>
</main>

<style>
  .desktop {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    background: #0b0907
      url("../../assets/backgrounds/desktop-background.svg") center / cover
      no-repeat;
    color: #f4a044;
    font-family: "VT323", monospace;
    padding: 24px;
  }
  header {
    display: flex;
    width: 100%;
    justify-content: flex-end;
    align-items: center;
    width: max-w;
  }
  footer {
    display: flex;
    align-self: stretch;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin: auto -24px -24px;
    padding: 8px 12px;
    background-color: #b1b1af;
    color: #172030;
  }
  .desktop-icons {
    display: grid;
    grid-template-columns: repeat(2, 110px);
    gap: 12px;
    align-content: start;
    align-self: flex-start;
  }
</style>

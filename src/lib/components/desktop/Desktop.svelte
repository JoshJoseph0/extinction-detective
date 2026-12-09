<script lang="ts">
  //imports
  import { onMount } from "svelte";
  import DesktopIcon from "./DesktopIcon.svelte";
  import Start from "#lib/applications/desktop/start.svelte";
  //this is the props that are passed to the desktop component, which are the user number and the onLogout function
  let {
    userNumber,
    onLogout,
  }: {
    userNumber: string;
    onLogout: () => Promise<void>;
  } = $props();

  //all the apps that the user needs are stored in a list here
  const apps = [
    {
      id: "mail",
      name: "Mail",
      icon: "/images/icons/mail.svg",
      purpose: "Assignments, company announcements, rewards and notifications.",
    },
    {
      id: "planet-scan",
      name: "Planet Scan",
      icon: "/images/icons/planet-scan.svg",
      purpose: "Explore the planet, cities and AI-generated 3D buildings.",
    },
    {
      id: "messaging",
      name: "Communications",
      icon: "/images/icons/comms.svg",
      purpose: "Message survivors, researchers and other individuals.",
    },
    {
      id: "notebook",
      name: "Notebook",
      icon: "/images/icons/notebook.svg",
      purpose: "Record discoveries, write theories and connect evidence.",
    },
    {
      id: "ethics-committee",
      name: "Ethics Committee",
      icon: "/images/icons/ethics-committee.svg",
      purpose: "Discuss scientific discoveries and moral dilemmas with AI.",
    },
    {
      id: "reporting-committee",
      name: "Reporting Committee",
      icon: "/images/icons/reporting-committee.svg",
      purpose: "Report individuals, conversations or suspicious activity.",
    },
    {
      id: "company-archives",
      name: "Company Archives",
      icon: "/images/icons/archives.svg",
      purpose:
        "Read existing company documents and personalised AI-generated reports.",
    },
  ];
  //for hover effect and going onto the app
  function openApp(id: string) {
    console.log("Opening:", id);
  }

  let now = $state<Date | null>(null);
  const displayDate = $derived.by(() => {
    if (!now) return null;
    const date = new Date(now);
    date.setFullYear(2192);
    return date;
  });

  onMount(() => {
    const updateClock = () => {
      now = new Date();
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  });
</script>

*this protects from unauthorized access to the desktop, and makes sure the user
is logged in before they can access the desktop*

<main class="desktop">
  <header></header>
  <div class="desktop-icons">
    {#each apps as app (app.id)}
      <DesktopIcon
        name={app.name}
        icon={app.icon}
        description={app.purpose}
        onOpen={() => openApp(app.id)}
      />
    {/each}
  </div>
  <footer>
    //this is the start menu, which has the onLogout function and the onSettings
    function, which opens the system settings app
    <Start {onLogout} onSettings={() => openApp("system-settings")} />
    <div id="datetime">
      <p>
        <time datetime={now?.toISOString()}>
          {now?.toLocaleTimeString("en-GB") ?? "--:--:--"}
        </time>
      </p>
      <p>
        <time datetime={displayDate?.toISOString()}>
          {displayDate?.toLocaleDateString("en-GB") ?? "--/--/2192"}
        </time>
      </p>
    </div>
  </footer>
</main>

<style>
  .desktop {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    background: #0b0907
      url("/images/bef6c444-61ac-4c2d-b6da-edaa9f72945e%201.svg") center / cover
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

  #datetime {
    display: flex;
    gap: 3rem;
  }
  .desktop-icons {
    display: grid;
    grid-template-columns: repeat(2, 110px);
    gap: 12px;
    align-content: start;
    align-self: flex-start;
  }
</style>

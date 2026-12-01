<script lang="ts">
  let { userNumber }: { userNumber: string } = $props();
  const now = new Date();
</script>

<footer class="taskbar">
  <p class="session">Investigator <span>{userNumber}</span></p>
  <p class="date"><time datetime={now.toISOString()}>{now.toLocaleDateString()}</time></p>
  <p class="clock"><time datetime={now.toISOString()}>{now.toLocaleTimeString()}</time></p>
</footer>

<style>
  .taskbar {
    grid-area: 17 / 1 / -1 / -1;
    display: grid;
    grid-template-columns: repeat(32, minmax(0, 1fr));
    align-items: center;
    border-top: clamp(2px, 0.55cqh, 6px) solid var(--afterlight-teal);
    background: var(--afterlight-charcoal);
    color: var(--afterlight-teal);
    text-transform: uppercase;
  }

  p { margin: 0; }
  .session { grid-column: 3 / 18; overflow-wrap: anywhere; }
  .session span { color: var(--afterlight-orange); }
  .date { grid-column: 21 / 26; text-align: right; }
  .clock { grid-column: 26 / 31; text-align: right; }
</style>
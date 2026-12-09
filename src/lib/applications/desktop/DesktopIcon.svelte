<script lang="ts">
  let { name, symbol, onOpen }: {
    name: string;
    symbol: "mail" | "scan" | "comms" | "exit";
    onOpen: () => void;
  } = $props();
</script>

<button class="desktop-icon" onclick={onOpen}>
  <span class="cell" aria-hidden="true"><span class={symbol}></span></span>
  <span>{name}</span>
</button>

<style>
button{
  display: block;
  padding: 0;
  margin: 0;
}
  .desktop-icon {
    position: relative;
    isolation: isolate;
    display: flex;
    align-items: center;
    gap: 1.5625cqw;
    width: 100%;
    min-height: var(--desktop-icon-min-height, 0);
    padding-right: 1rem;
    overflow: hidden;
    border: clamp(2px, 0.55cqh, 6px) solid var(--afterlight-teal);
    border-left: 0;
    border-radius: 0 100vmax 100vmax 0;
    background: var(--afterlight-charcoal);
    color: var(--afterlight-teal);
    font: inherit;
    text-align: left;
    text-transform: uppercase;
  }

  .desktop-icon::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: var(--afterlight-teal);
    opacity: 0.18;
    transform: translateX(-101%);
    transition: transform 180ms ease-out;
    content: "";
  }

  .desktop-icon:hover::before,
  .desktop-icon:focus-visible::before { transform: translateX(0); }

  .desktop-icon:focus-visible {
    outline: 2px solid var(--afterlight-orange);
    outline-offset: -6px;
  }

  .cell {
    display: grid;
    flex: none;
    place-items: center;
    width: min(5.55cqh, 3.125cqw);
    aspect-ratio: 1;
    font-size: min(5.55cqh, 3.125cqw);
  }

  .mail {
    position: relative;
    width: 0.8em;
    height: 0.56em;
    background: currentColor;
  }

  .mail::after {
    position: absolute;
    inset: 0.15em 0.12em auto;
    height: 0.07em;
    background: var(--afterlight-charcoal);
    content: "";
  }

  .scan {
    position: relative;
    width: 1em;
    height: 1em;
    border-radius: 50%;
    background: currentColor;
  }

  .scan::after {
    position: absolute;
    inset: 0.42em 0 0.42em 0.3em;
    background: var(--afterlight-charcoal);
    content: "";
  }

  .comms {
    width: 0.62em;
    height: 0.18em;
    margin-right: 0.18em;
    background: currentColor;
    box-shadow: 0.14em -0.26em currentColor, 0.08em 0.26em currentColor;
  }

  .exit {
    position: relative;
    width: 0.8em;
    height: 0.65em;
    border: 0.1em solid currentColor;
    border-right: 0;
  }

  .exit::after {
    position: absolute;
    inset: calc(50% - 0.05em) 0 auto auto;
    width: 0.45em;
    height: 0.1em;
    background: currentColor;
    content: "";
  }

  @media (prefers-reduced-motion: reduce) {
    .desktop-icon::before { transition: none; }
  }
</style>

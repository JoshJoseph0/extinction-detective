<script lang="ts">
  import EmailHeading from './EmailHeading.svelte';
  import { formatMailDate, type HeadingOrigin, type MailThread } from './mail-types';

  let { thread, index, disabled, onselect }: {
    thread: MailThread; index: number; disabled: boolean;
    onselect: (thread: MailThread, origin: HeadingOrigin) => void;
  } = $props();
  let trigger: HTMLButtonElement;
  let home: HTMLDivElement;
  let heading: HTMLDivElement;
  const timestamp = $derived(formatMailDate(thread.updatedAt ?? thread.createdAt));
</script>

<button bind:this={trigger} class="record" {disabled} aria-label={`Open ${thread.subject}`}
  onclick={() => onselect(thread, { heading, home, trigger })}>
  <svg class="boundary" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
    <rect x="0.5" y="0.5" width="99" height="99" pathLength="1" />
  </svg>
  <span class="record-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
  <div class="heading-home" bind:this={home}>
    <div class="heading-object" bind:this={heading}>
      <EmailHeading subject={thread.subject} department={thread.department} />
    </div>
  </div>
  <span class="open-mark" aria-hidden="true">↗</span>
  {#if timestamp}<time datetime={thread.updatedAt ?? thread.createdAt}>{timestamp}</time>{/if}
</button>

<style>
  .record { position: relative; display: grid; grid-template-columns: 2rem minmax(0, 1fr) 1.5rem; gap: 0.75rem; align-items: start; width: 100%; min-height: 7rem; padding: 1.35rem 1.15rem; border: 0; border-block: 1px solid var(--afterlight-teal); background: var(--afterlight-charcoal); color: var(--afterlight-cream); text-align: left; font: inherit; transition: padding-inline-start 150ms ease-out; }
  .record:hover:not(:disabled) { padding-inline-start: 1.45rem; }
  .record:focus-visible { outline: 2px solid var(--afterlight-orange); outline-offset: 4px; }
  .record-number, .open-mark { color: var(--afterlight-teal); font-size: 0.75rem; }
  .open-mark { justify-self: end; color: var(--afterlight-orange); font-size: 1rem; }
  .heading-home { min-width: 0; min-height: 3.5rem; }
  .heading-object { position: relative; width: 100%; text-align: left; pointer-events: none; }
  time { grid-column: 2 / -1; color: var(--afterlight-teal); font-size: 0.625rem; letter-spacing: 0.04em; text-transform: uppercase; }
  .boundary { position: absolute; inset: -1px 0; width: 100%; height: calc(100% + 2px); overflow: visible; pointer-events: none; }
  rect { fill: none; stroke: var(--afterlight-orange); stroke-width: 1.5px; vector-effect: non-scaling-stroke; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 260ms ease-in-out; }
  .record:hover:not(:disabled) rect, .record:focus-visible rect, .record:disabled rect { stroke-dashoffset: 0; }
  .record:disabled { cursor: default; }
  @media (prefers-reduced-motion: reduce) { .record, rect { transition: none; } .record:hover:not(:disabled) { padding-inline-start: 1.15rem; } }
  @media (max-width: 480px) { .record { grid-template-columns: 1.25rem minmax(0, 1fr) 1rem; gap: 0.5rem; padding-inline: 0.75rem; } }
</style>

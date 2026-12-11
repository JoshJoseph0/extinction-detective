<script lang="ts">
  import { gsap } from 'gsap';
  import MailListItem from './MailListItem.svelte';
  import type { HeadingOrigin, MailThread } from './mail-types';

  let { threads, loading, busy, error, onselect, onrefresh }: {
    threads: MailThread[]; loading: boolean; busy: boolean; error: string;
    onselect: (thread: MailThread, origin: HeadingOrigin) => void;
    onrefresh: () => void;
  } = $props();

  function reveal(node: HTMLElement, index: number) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = gsap.fromTo(node, { opacity: 0, x: 12, clipPath: 'inset(0 0 100% 0)' }, {
      opacity: 1, x: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.28,
      delay: 0.12 + index * 0.065, ease: 'power2.out', clearProps: 'all'
    });
    return { destroy: () => animation.kill() };
  }
</script>

<section class="inbox" aria-label="Mail inbox" aria-busy={loading}>
  <header>
    <h3>Inbox <span>/ {String(threads.length).padStart(2, '0')}</span></h3>
    <span class="channel">Internal correspondence</span>
  </header>
  {#if loading && !threads.length}
    <p class="status" role="status">Retrieving correspondence.</p>
  {:else if threads.length}
    <ol>
      {#each threads as thread, index (thread._id)}
        <li use:reveal={index}><MailListItem {thread} {index} disabled={busy} {onselect} /></li>
      {/each}
    </ol>
  {:else if !error}
    <p class="status">No correspondence available.</p>
  {/if}
  {#if loading && threads.length}<p class="status" role="status">Refreshing correspondence.</p>{/if}
  {#if error}
    <div class="mail-error"><p role="alert">{error}</p><button onclick={onrefresh} disabled={loading || busy}>Refresh mailbox</button></div>
  {/if}
</section>

<style>
  .inbox { display: grid; align-content: start; gap: 1.75rem; color: var(--afterlight-cream); font: 400 0.8125rem / 1.6 var(--afterlight-utility-font); }
  header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.75rem; padding-block: 0.5rem 1rem; border-bottom: 1px solid var(--afterlight-teal); }
  h3 { margin: 0; font: 400 1rem / 1.5 var(--afterlight-display-font); text-transform: uppercase; }
  h3 span { color: var(--afterlight-orange); }
  .channel { color: var(--afterlight-teal); font-size: 0.625rem; letter-spacing: 0.05em; text-transform: uppercase; }
  ol { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
  .status { margin: 0; padding-block: 1rem; }
  .mail-error { border-left: 2px solid var(--afterlight-orange); padding-left: 1rem; }
  .mail-error p { margin: 0 0 0.75rem; }
  button { border: 1px solid var(--afterlight-teal); background: transparent; padding: 0.65rem 1rem; color: var(--afterlight-cream); font: inherit; }
  button:focus-visible { outline: 2px solid var(--afterlight-orange); outline-offset: 3px; }
  button:hover { border-color: var(--afterlight-orange); }
</style>

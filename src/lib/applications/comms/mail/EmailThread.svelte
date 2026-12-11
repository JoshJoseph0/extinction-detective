<script lang="ts">
  import { gsap } from 'gsap';
  import { formatMailDate, type MailMessage } from './mail-types';
  let { messages, department, incomingIds }: {
    messages: MailMessage[]; department: string; incomingIds: string[];
  } = $props();

  function arrive(node: HTMLElement, isNew: boolean) {
    if (!isNew) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation = gsap.fromTo(node, { opacity: 0, y: reduced ? 0 : 8, clipPath: reduced ? 'none' : 'inset(0 0 100% 0)' }, {
      opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: reduced ? 0.05 : 0.28, ease: 'power2.out', clearProps: 'all'
    });
    const frame = requestAnimationFrame(() => {
      const history = node.parentElement;
      if (node.isConnected && history) history.scrollTop = history.scrollHeight;
    });
    return { destroy: () => { cancelAnimationFrame(frame); animation.kill(); } };
  }
</script>

<section class="correspondence" aria-label="Correspondence history" aria-live="polite" aria-relevant="additions">
  {#each messages as message, index (message._id)}
    <article class="message" class:outgoing={message.sender === 'investigator'} use:arrive={incomingIds.includes(message._id)}>
      <header>
        <span>{message.sender === 'investigator' ? 'Investigator · sent' : `${department.replaceAll('-', ' ')} division`}</span>
        {#if formatMailDate(message.createdAt)}<time datetime={message.createdAt}>{formatMailDate(message.createdAt)}</time>{/if}
      </header>
      {#if index === 0}<span class="assignment-label">Assignment</span>{/if}
      <p>{message.body}</p>
    </article>
  {/each}
</section>

<style>
  .correspondence { min-height: 0; overflow: var(--mail-history-overflow, auto); overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--afterlight-teal) var(--afterlight-charcoal); padding-inline: clamp(1rem, 3vw, 2rem); }
  .message { padding-block: 1.4rem; border-bottom: 1px solid var(--afterlight-teal); }
  .message:last-child { border-bottom: 0; }
  header { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; justify-content: space-between; color: var(--afterlight-teal); font-size: 0.625rem; letter-spacing: 0.04em; text-transform: uppercase; }
  .outgoing header { color: var(--afterlight-orange); }
  time { font-variant-numeric: tabular-nums; }
  .assignment-label { display: block; margin-top: 1rem; color: var(--afterlight-teal); font-size: 0.6875rem; text-transform: uppercase; letter-spacing: 0.08em; }
  p { max-width: 70ch; margin: 0.85rem 0 0; white-space: pre-wrap; overflow-wrap: anywhere; font-size: clamp(0.8125rem, 1.1vw, 0.9375rem); line-height: 1.8; }
  @media (max-height: 620px) { .message { padding-block: 0.85rem; } }
</style>

<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { gsap } from 'gsap';
  import { revealMail, retractMail, type MailMotionElements } from '#lib/animation/mail/mail-motion.ts';
  import EmailThread from './EmailThread.svelte';
  import ReplyForm from './ReplyForm.svelte';
  import type { HeadingOrigin, MailMessage, MailThread, ViewerPhase } from './mail-types';

  let { thread, messages, origin, question = $bindable(''), sending, refreshing, error, incomingIds,
    onsend, onrefresh, onclosed }: {
    thread: MailThread; messages: MailMessage[]; origin: HeadingOrigin;
    question: string; sending: boolean; refreshing: boolean; error: string; incomingIds: string[];
    onsend: () => void; onrefresh: () => void; onclosed: () => void;
  } = $props();
  const id = $props.id();
  let dialog: HTMLDialogElement;
  let dock: HTMLDivElement;
  let shade: HTMLDivElement;
  let surface: HTMLDivElement;
  let top: HTMLSpanElement;
  let left: HTMLSpanElement;
  let right: HTMLSpanElement;
  let bottom: HTMLSpanElement;
  let tools: HTMLDivElement;
  let interior: HTMLDivElement;
  let closeButton: HTMLButtonElement;
  let phase = $state<ViewerPhase>('opening');
  let timeline: gsap.core.Timeline | undefined;
  let finished = false;
  let mounted = false;
  let previousHomeHeight = '';
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = (): MailMotionElements => ({
    heading: origin.heading, shade, surface, top, sides: [left, right], bottom,
    content: [tools, interior]
  });

  function restoreHeading() {
    gsap.set(origin.heading, { clearProps: 'all' });
    if (origin.home.isConnected) origin.home.append(origin.heading);
    origin.home.style.minHeight = previousHomeHeight;
  }

  function finishOpen() {
    if (finished) return;
    phase = 'open';
    gsap.set(origin.heading, { clearProps: 'transform,width,opacity' });
    gsap.set([tools, interior, shade, surface], { opacity: 1, y: 0 });
    gsap.set([top, bottom], { scaleX: 1 });
    gsap.set([left, right], { scaleY: 1 });
    closeButton.focus({ preventScroll: true });
  }

  function finishClose() {
    if (finished) return;
    finished = true;
    timeline?.kill();
    restoreHeading();
    dialog.close();
    const trigger = origin.trigger;
    onclosed();
    void tick().then(() => {
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    });
  }

  function closeViewer() {
    if (!mounted || phase === 'closing' || finished) return;
    phase = 'closing';
    timeline?.kill();
    try {
      const destination = origin.home.isConnected ? origin.home.getBoundingClientRect() : null;
      timeline = retractMail(elements(), destination, reduced(), finishClose);
    } catch {
      finishClose();
    }
  }

  function handleKey(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    closeViewer();
  }

  function settleMotion() {
    if (phase === 'opening' || phase === 'closing') timeline?.progress(1);
  }

  onMount(() => {
    // A modal dialog is in the browser top layer, outside transformed desktop stacking contexts.
    const source = origin.heading.getBoundingClientRect();
    previousHomeHeight = origin.home.style.minHeight;
    origin.home.style.minHeight = `${source.height}px`;
    dialog.showModal();
    dock.append(origin.heading);
    mounted = true;
    try {
      timeline = revealMail(elements(), source, reduced(), finishOpen);
    } catch {
      finishOpen();
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    preference.addEventListener('change', settleMotion);
    return () => {
      mounted = false;
      finished = true;
      timeline?.kill();
      preference.removeEventListener('change', settleMotion);
      restoreHeading();
      if (dialog.open) dialog.close();
    };
  });
</script>

<svelte:window onresize={settleMotion} />

<dialog bind:this={dialog} class="mail-dialog" aria-labelledby={`${id}-heading`}
  onkeydown={handleKey} oncancel={(event) => { event.preventDefault(); closeViewer(); }}
  onclose={() => { if (!finished) finishClose(); }}>
  <div class="isolation" bind:this={shade} aria-hidden="true"></div>
  <section class="sheet" aria-label="Email viewer" data-phase={phase}>
    <div class="surface" bind:this={surface} aria-hidden="true"></div>
    <div class="frame" aria-hidden="true">
      <span class="top" bind:this={top}></span><span class="left" bind:this={left}></span>
      <span class="right" bind:this={right}></span><span class="bottom" bind:this={bottom}></span>
    </div>
    <header class="viewer-header">
      <div class="heading-dock" id={`${id}-heading`} bind:this={dock}></div>
      <div class="viewer-tools" bind:this={tools}>
        <button type="button" onclick={closeViewer} bind:this={closeButton} aria-label="Return to inbox">Return to inbox <span aria-hidden="true">↗</span></button>
      </div>
    </header>
    <div class="interior" bind:this={interior} inert={phase !== 'open'}>
      <EmailThread {messages} department={thread.department} {incomingIds} />
      <ReplyForm bind:question {sending} {refreshing} {error} {onsend} {onrefresh} id={`${id}-reply`} />
    </div>
  </section>
</dialog>

<style>
  .mail-dialog { position: fixed; inset: 0; width: 100%; max-width: none; height: 100%; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: transparent; color: var(--afterlight-cream); font: 400 0.8125rem / 1.6 var(--afterlight-utility-font); }
  .mail-dialog::backdrop { background: transparent; }
  .isolation { position: absolute; inset: 0; background: rgb(5 6 8 / 83%); }
  .sheet { position: absolute; inset: 11.111vh 15.625vw; inset-block: 11.111dvh; display: grid; grid-template-rows: auto minmax(0, 1fr); min-width: 0; isolation: isolate; }
  .surface { position: absolute; inset: 0; z-index: -1; background: var(--afterlight-charcoal); }
  .frame { position: absolute; inset: 0; pointer-events: none; }
  .frame span { position: absolute; background: var(--afterlight-teal); }
  .top, .bottom { left: 0; right: 0; height: 1px; }
  .frame .top { top: 0; background: var(--afterlight-orange); }
  .bottom { bottom: 0; }
  .left, .right { top: 0; bottom: 0; width: 1px; }
  .left { left: 0; } .right { right: 0; }
  .viewer-header { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 1rem; align-items: start; padding: clamp(1rem, 3vw, 2rem); border-bottom: 1px solid var(--afterlight-teal); }
  .heading-dock { position: relative; min-width: 0; min-height: 3.5rem; z-index: 1; }
  .viewer-tools { padding-top: 0.1rem; }
  .viewer-tools button { display: flex; align-items: center; gap: 1rem; min-height: 2.75rem; padding: 0 0.4rem; border: 0; background: transparent; color: var(--afterlight-teal); font: inherit; font-size: 0.625rem; text-transform: uppercase; }
  .viewer-tools span { color: var(--afterlight-orange); font-size: 1rem; }
  .viewer-tools button:hover { color: var(--afterlight-orange); }
  .viewer-tools button:focus-visible { outline: 2px solid var(--afterlight-orange); outline-offset: 3px; }
  .interior { display: grid; grid-template-rows: minmax(3rem, 1fr) auto; min-height: 0; }
  @media (max-width: 800px) { .sheet { inset-inline: 6.25vw; inset-block: 8.333dvh; } }
  @media (max-width: 480px) { .sheet { inset-inline: 1rem; inset-block: 1.5rem; } .viewer-header { grid-template-columns: minmax(0, 1fr); gap: 0.25rem; padding-block: 0.8rem; } .viewer-tools { justify-self: end; } .viewer-tools button { min-height: 2rem; } }
  @media (max-height: 620px) { .sheet { inset-block: 1rem; } .viewer-header { padding-block: 0.65rem; } }
  @media (max-height: 480px) { .interior { --mail-history-overflow: visible; display: block; overflow: auto; overscroll-behavior: contain; } }
</style>

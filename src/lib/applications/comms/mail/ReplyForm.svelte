<script lang="ts">
  let { question = $bindable(''), sending, refreshing, onsend, error, onrefresh, id }: {
    question: string; sending: boolean; refreshing: boolean; onsend: () => void;
    error: string; onrefresh: () => void; id: string;
  } = $props();
</script>

<form onsubmit={(event) => { event.preventDefault(); onsend(); }} aria-busy={sending}>
  <div class="composer-heading">
    <label for={id}>Your correspondence</label>
    <span aria-hidden="true">{question.length} / 1000</span>
  </div>
  <textarea {id} name="correspondence" bind:value={question} maxlength={1000} disabled={sending}
    placeholder="Compose internal correspondence." aria-describedby={`${id}-status`}></textarea>
  <div class="composer-footer">
    <p id={`${id}-status`} role="status">{sending ? 'Transmitting. Awaiting response.' : refreshing ? 'Refreshing correspondence.' : ''}</p>
    <button class="send" type="submit" disabled={sending || refreshing || !question.trim()}>
      <svg aria-hidden="true" viewBox="0 0 240 48" preserveAspectRatio="none"><path d="M1 1 H215 A23 23 0 0 1 215 47 H1 Z" pathLength="1" /></svg>
      <span>{sending ? 'Transmitting' : 'Send transmission'}</span><span aria-hidden="true">→</span>
    </button>
  </div>
  {#if error}
    <div class="error"><p role="alert">{error} Your draft has been kept.</p><button type="button" onclick={onrefresh} disabled={sending || refreshing}>Refresh correspondence</button></div>
  {/if}
</form>

<style>
  form { display: grid; gap: 0.75rem; padding: 1.25rem clamp(1rem, 3vw, 2rem); border-top: 1px solid var(--afterlight-teal); }
  .composer-heading, .composer-footer { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; }
  label { color: var(--afterlight-teal); text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.6875rem; }
  .composer-heading > span { font-size: 0.625rem; color: var(--afterlight-teal); }
  textarea { display: block; width: 100%; min-height: 5rem; max-height: 20vh; resize: vertical; padding: 0.8rem; border: 1px solid var(--afterlight-teal); border-radius: 0; background: var(--afterlight-charcoal); color: var(--afterlight-cream); font: inherit; line-height: 1.6; }
  textarea::placeholder { color: var(--afterlight-cream); opacity: 0.55; }
  textarea:focus-visible { outline: 2px solid var(--afterlight-orange); outline-offset: 3px; }
  .composer-footer p { margin: 0; font-size: 0.6875rem; }
  .send { position: relative; flex: none; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 2.75rem; padding: 0.7rem 1.5rem 0.7rem 1rem; border: 0; border-radius: 0 100vmax 100vmax 0; background: transparent; color: var(--afterlight-teal); font: inherit; font-size: 0.6875rem; text-transform: uppercase; }
  .send svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
  .send path { fill: none; stroke: var(--afterlight-teal); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .send:hover:not(:disabled) path, .send:focus-visible path { stroke: var(--afterlight-orange); stroke-dasharray: 1; animation: trace 240ms ease-out; }
  .send:focus-visible { outline: 2px solid var(--afterlight-orange); outline-offset: 3px; }
  .send:disabled { opacity: 0.5; cursor: not-allowed; }
  .error { border-left: 2px solid var(--afterlight-orange); padding-left: 0.75rem; font-size: 0.75rem; }
  .error p { margin: 0 0 0.5rem; }
  .error button { padding: 0.35rem 0; border: 0; background: transparent; color: var(--afterlight-orange); font: inherit; text-decoration: underline; text-underline-offset: 0.2em; }
  @keyframes trace { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  @media (max-width: 600px) { .composer-footer { align-items: stretch; flex-direction: column; gap: 0.5rem; } .composer-footer p:empty { display: none; } .send { align-self: flex-end; } }
  @media (max-height: 620px) { form { padding-block: 0.65rem; gap: 0.5rem; } textarea { min-height: 3rem; } }
  @media (prefers-reduced-motion: reduce) { .send:hover:not(:disabled) path, .send:focus-visible path { animation: none; } }
</style>

<script lang="ts">
  import { onMount } from 'svelte';
  import MailInbox from './mail/MailInbox.svelte';
  import EmailViewer from './mail/EmailViewer.svelte';
  import type { HeadingOrigin, Mailbox, MailMessage, MailThread } from './mail/mail-types';

  let thread = $state<MailThread | null>(null);
  let messages = $state<MailMessage[]>([]);
  let origin = $state<HeadingOrigin | null>(null);
  let selectedId = $state<string | null>(null);
  let question = $state('');
  let loading = $state(true);
  let sending = $state(false);
  let loadError = $state('');
  let sendError = $state('');
  let incomingIds = $state<string[]>([]);
  let disposed = false;
  let mailboxRequest: AbortController | undefined;
  let replyRequest: AbortController | undefined;
  const threads = $derived(thread ? [thread] : []);
  const selectedThread = $derived(threads.find((item) => item._id === selectedId));

  async function loadMailbox() {
    if (sending) return;
    mailboxRequest?.abort();
    const request = new AbortController();
    mailboxRequest = request;
    loading = true;
    loadError = '';
    try {
      const response = await fetch('/api/test-mail-thread', { method: 'POST', signal: request.signal });
      if (!response.ok) throw new Error('Unable to retrieve mailbox. Refresh to try again.');
      const data: Mailbox = await response.json();
      if (disposed || request.signal.aborted) return;
      thread = data.thread;
      messages = data.messages;
      sendError = '';
    } catch (error) {
      if (!disposed && !request.signal.aborted) {
        loadError = error instanceof Error ? error.message : 'Unable to load mail.';
      }
    } finally {
      if (!disposed && mailboxRequest === request) loading = false;
    }
  }

  async function sendReply() {
    const outgoing = question.trim();
    if (!outgoing || sending || loading) return;
    sending = true;
    sendError = '';
    const request = new AbortController();
    replyRequest = request;
    try {
      const response = await fetch('/api/test-mail-reply', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: outgoing }), signal: request.signal
      });
      if (!response.ok) throw new Error('Transmission unsuccessful. Refresh correspondence before trying again.');
      const data: Mailbox = await response.json();
      if (disposed || request.signal.aborted) return;
      const previousIds = new Set(messages.map((message) => message._id));
      incomingIds = data.messages.filter((message) => !previousIds.has(message._id)).map((message) => message._id);
      thread = data.thread;
      messages = data.messages;
      question = '';
    } catch (error) {
      if (!disposed && !request.signal.aborted) {
        sendError = error instanceof Error ? error.message : 'Transmission unsuccessful.';
      }
    } finally {
      if (!disposed) sending = false;
    }
  }

  function selectThread(item: MailThread, source: HeadingOrigin) {
    if (origin || loading) return;
    selectedId = item._id;
    origin = source;
    incomingIds = [];
  }

  function closeThread() {
    selectedId = null;
    origin = null;
  }

  onMount(() => {
    void loadMailbox();
    return () => {
      disposed = true;
      mailboxRequest?.abort();
      replyRequest?.abort();
    };
  });
</script>

<div class="mail">
  <MailInbox {threads} {loading} busy={origin !== null} error={loadError}
    onselect={selectThread} onrefresh={() => { void loadMailbox(); }} />
  {#if origin && selectedThread}
    <EmailViewer thread={selectedThread} {messages} {origin} bind:question {sending} refreshing={loading}
      error={sendError || loadError} {incomingIds} onsend={() => { void sendReply(); }}
      onrefresh={() => { void loadMailbox(); }} onclosed={closeThread} />
  {/if}
</div>

<style>
  .mail {
    min-width: 0;
  }
</style>

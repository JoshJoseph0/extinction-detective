import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { compile } from 'svelte/compiler';
import { render } from 'svelte/server';
import ts from 'typescript';
import { gsap } from 'gsap';

// All generated test modules live in the existing ignored build directory.
const output = resolve('.svelte-kit/mail-ui-tests');
await mkdir(output, { recursive: true });
const components = ['EmailHeading', 'MailListItem', 'MailInbox', 'ReplyForm'];
for (const name of components) {
  const source = await readFile(`src/lib/applications/comms/mail/${name}.svelte`, 'utf8');
  const result = compile(source, { filename: `${name}.svelte`, generate: 'server', runes: true });
  const code = result.js.code.replaceAll(/\.svelte(['"])/g, '.mjs$1').replaceAll(/(['"])\.\/mail-types\1/g, "'./mail-types.mjs'");
  await writeFile(join(output, `${name}.mjs`), code);
}
for (const [name, path] of [
  ['mail-types', 'src/lib/applications/comms/mail/mail-types.ts'],
  ['mail-motion', 'src/lib/animation/mail/mail-motion.ts']
]) {
  const source = await readFile(path, 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
  await writeFile(join(output, `${name}.mjs`), result.outputText);
}
const load = async (name) => import(pathToFileURL(join(output, `${name}.mjs`)).href);
const { default: Inbox } = await load('MailInbox');
const { default: ReplyForm } = await load('ReplyForm');
const { default: Heading } = await load('EmailHeading');
const { revealMail, retractMail } = await load('mail-motion');
const noop = () => {};
const thread = { _id: 'one', subject: 'First assignment', department: 'recovery' };

test('inbox supports multiple real threads without inventing unread states or dates', () => {
  const html = render(Inbox, { props: {
    threads: [thread, { ...thread, _id: 'two', subject: 'Follow-up assignment' }],
    loading: false, busy: false, error: '', onselect: noop, onrefresh: noop
  } }).body;
  assert.match(html, /First assignment/);
  assert.match(html, /Follow-up assignment/);
  assert.match(html, /02/);
  assert.doesNotMatch(html, /Invalid Date|unread|<time/);
});

test('refresh retains the original inbox entries that own moving headings', () => {
  const html = render(Inbox, { props: {
    threads: [thread], loading: true, busy: true, error: '', onselect: noop, onrefresh: noop
  } }).body;
  assert.match(html, /Open First assignment/);
  assert.match(html, /Refreshing correspondence/);
});

test('subject content is escaped as text', () => {
  const html = render(Heading, { props: { subject: '<script>private()</script>', department: 'recovery' } }).body;
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script(?:>|&gt;)/);
});

test('sending and refreshing prevent a second submission and preserve the draft', () => {
  for (const [sending, refreshing] of [[true, false], [false, true]]) {
    const html = render(ReplyForm, { props: {
      question: 'Keep my draft', sending, refreshing, onsend: noop, error: '', onrefresh: noop, id: 'reply'
    } }).body;
    assert.match(html, /Keep my draft/);
    assert.match(html, /type="submit" disabled/);
  }
});

test('failure keeps draft text and offers refresh', () => {
  const html = render(ReplyForm, { props: {
    question: 'Keep my draft', sending: false, refreshing: false, onsend: noop,
    error: 'Transmission unsuccessful.', onrefresh: noop, id: 'reply'
  } }).body;
  assert.match(html, /Keep my draft/);
  assert.match(html, /Your draft has been kept/);
  assert.match(html, /Refresh correspondence/);
});

// Plain animation targets exercise the real GSAP timelines without a browser or network.
function targets() {
  const box = { left: 200, top: 100, width: 500, height: 60 };
  const node = () => ({ x: 0, y: 0, opacity: 1, scaleX: 1, scaleY: 1, width: 500, transformOrigin: '' });
  const heading = { ...node(), getBoundingClientRect: () => ({
    ...box, left: box.left + heading.x, top: box.top + heading.y, width: heading.width
  }) };
  return {
    heading,
    shade: node(), surface: node(), top: node(), sides: [node(), node()], bottom: node(), content: [node(), node()]
  };
}
globalThis.window = { innerWidth: 1200, innerHeight: 800 };

test('heading travels through viewport centre and frame finishes constructed', () => {
  const elements = targets();
  let complete = false;
  const motion = revealMail(elements, { left: 750, top: 250, width: 320, height: 60 }, false, () => { complete = true; });
  motion.pause().time(0.42);
  assert.equal(elements.heading.x + 200 + 250, 600);
  assert.equal(elements.heading.y + 100 + 30, 400);
  motion.progress(1);
  assert.equal(complete, true);
  assert.equal(elements.heading.x, 0);
  assert.equal(elements.heading.y, 0);
  assert.equal(elements.top.scaleX, 1);
  assert.equal(elements.sides[0].scaleY, 1);
  assert.equal(elements.bottom.scaleX, 1);
  motion.kill();
});

test('closing uses the current inbox location, including a changed viewport layout', () => {
  const elements = targets();
  let complete = false;
  const motion = retractMail(elements, { left: 40, top: 300, width: 250, height: 60 }, false, () => { complete = true; });
  motion.pause().progress(1);
  assert.equal(elements.heading.x + 200, 40);
  assert.equal(elements.heading.y + 100, 300);
  assert.equal(elements.heading.width, 250);
  assert.equal(elements.shade.opacity, 0);
  assert.equal(elements.top.scaleX, 0);
  assert.equal(complete, true);
  motion.kill();
});

test('reduced motion has no heading travel and finishes immediately', () => {
  const elements = targets();
  const motion = revealMail(elements, { left: 750, top: 250, width: 320, height: 60 }, true, noop);
  motion.pause().progress(0.5);
  assert.equal(elements.heading.x, 0);
  assert.equal(elements.heading.y, 0);
  assert.ok(motion.duration() < 0.05);
  motion.progress(1).kill();
});

test('an interrupted opening can close from its current measured position', () => {
  const elements = targets();
  const opening = revealMail(elements, { left: 750, top: 250, width: 320, height: 60 }, false, noop);
  opening.pause().time(0.2).kill();
  const closing = retractMail(elements, { left: 750, top: 250, width: 320, height: 60 }, false, noop);
  closing.pause().progress(1).kill();
  const final = elements.heading.getBoundingClientRect();
  assert.equal(final.left, 750);
  assert.equal(final.top, 250);
  assert.equal(final.width, 320);
});

test('a missing inbox entry still allows a complete close', () => {
  let complete = false;
  const motion = retractMail(targets(), null, false, () => { complete = true; });
  motion.pause().progress(1).kill();
  assert.equal(complete, true);
});

after(() => { gsap.ticker.sleep(); delete globalThis.window; });

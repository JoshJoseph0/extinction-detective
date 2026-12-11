import { gsap } from 'gsap';

export type MailMotionElements = {
  heading: HTMLElement;
  shade: HTMLElement;
  surface: HTMLElement;
  top: HTMLElement;
  sides: HTMLElement[];
  bottom: HTMLElement;
  content: HTMLElement[];
};

export function revealMail(elements: MailMotionElements, source: DOMRect, reduced: boolean, done: () => void) {
  const { heading, shade, surface, top, sides, bottom, content } = elements;
  const target = heading.getBoundingClientRect();
  const duration = reduced ? 0.01 : 1;
  const center = {
    x: window.innerWidth / 2 - target.left - target.width / 2,
    y: window.innerHeight / 2 - target.top - target.height / 2
  };
  const timeline = gsap.timeline({ onComplete: done, defaults: { ease: 'power2.inOut' } });
  timeline.set(heading, { x: reduced ? 0 : source.left - target.left, y: reduced ? 0 : source.top - target.top, width: reduced ? target.width : source.width });
  timeline.set([shade, surface, ...content], { opacity: 0 });
  timeline.set([top, bottom], { scaleX: 0, transformOrigin: '50% 50%' });
  timeline.set(sides, { scaleY: 0, transformOrigin: '50% 0%' });
  timeline.to(shade, { opacity: 1, duration: 0.32 * duration }, 0);
  if (!reduced) {
    timeline.to(heading, { ...center, width: target.width, duration: 0.42, ease: 'power3.inOut' }, 0);
    timeline.to(heading, { x: 0, y: 0, duration: 0.22, ease: 'power2.inOut' }, 0.44);
  }
  timeline.to(top, { scaleX: 1, duration: 0.22 * duration }, 0.46 * duration);
  timeline.to(sides, { scaleY: 1, duration: 0.26 * duration }, 0.57 * duration);
  timeline.to(bottom, { scaleX: 1, duration: 0.18 * duration }, 0.76 * duration);
  timeline.to(surface, { opacity: 1, duration: 0.16 * duration }, 0.6 * duration);
  timeline.fromTo(content, { y: reduced ? 0 : 6 }, { opacity: 1, y: 0, duration: 0.18 * duration, stagger: 0.04 * duration, ease: 'power2.out' }, 0.68 * duration);
  return timeline;
}

export function retractMail(elements: MailMotionElements, destination: DOMRect | null, reduced: boolean, done: () => void) {
  const { heading, shade, surface, top, sides, bottom, content } = elements;
  const current = heading.getBoundingClientRect();
  // Measure the new inbox location at closing time, rather than reusing the opening rectangle.
  const x = Number(gsap.getProperty(heading, 'x')) || 0;
  const y = Number(gsap.getProperty(heading, 'y')) || 0;
  const duration = reduced ? 0.01 : 1;
  const timeline = gsap.timeline({ onComplete: done, defaults: { ease: 'power2.inOut' } });
  timeline.to(content, { opacity: 0, y: reduced ? 0 : 4, duration: 0.12 * duration }, 0);
  timeline.to(bottom, { scaleX: 0, duration: 0.12 * duration }, 0.06 * duration);
  timeline.to(sides, { scaleY: 0, duration: 0.18 * duration }, 0.12 * duration);
  timeline.to(surface, { opacity: 0, duration: 0.14 * duration }, 0.12 * duration);
  timeline.to(top, { scaleX: 0, duration: 0.16 * duration }, 0.24 * duration);
  if (destination && !reduced) {
    timeline.to(heading, {
      x: x + destination.left - current.left,
      y: y + destination.top - current.top,
      width: destination.width, duration: 0.36, ease: 'power3.inOut'
    }, 0.25);
  } else {
    timeline.to(heading, { opacity: 0, duration: 0.12 * duration }, 0.25 * duration);
  }
  timeline.to(shade, { opacity: 0, duration: 0.28 * duration }, 0.28 * duration);
  return timeline;
}

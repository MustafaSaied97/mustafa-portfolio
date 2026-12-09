import type { Dispose, MotionState } from './types';
const preferenceKey = 'ms-studio-motion';
const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));
function required<T extends Element>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing story element: ${selector}`);
  return node;
}
export function createStoryController(state: MotionState): Dispose {
  const controller = new AbortController();
  const { signal } = controller;
  const story = required<HTMLElement>('.story');
  const stage = required<HTMLElement>('.story-stage');
  const panels = [...story.querySelectorAll<HTMLElement>('.story-panel')];
  const chapters = [
    ...story.querySelectorAll<HTMLButtonElement>('[data-story-jump]'),
  ];
  const motionButton = required<HTMLButtonElement>('.motion-switch');
  const motionText = required<HTMLElement>('.motion-text');
  const title = required<HTMLElement>('#sculpture-title');
  const position = required<HTMLElement>('.story-position');
  const note = required<HTMLElement>('.sculpture-note');
  const progress = required<HTMLElement>('.reading-progress');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(preferenceKey);
  } catch {}
  let target = 0,
    current = 0,
    currentChapter = -1,
    frame = 0,
    lastFrame = 0;
  function updateTarget() {
    const rect = story.getBoundingClientRect();
    target = clamp(-rect.top / Math.max(1, story.offsetHeight - innerHeight));
    state.inView = rect.top < innerHeight && rect.bottom > 0;
  }
  function render(force = false) {
    if (!state.motion || (!state.inView && !force)) return;
    current = force ? target : current + (target - current) * 0.1;
    if (Math.abs(current - target) < 0.0001) current = target;
    state.progress = current;
    const t = Math.min(2.9999, current * 3),
      i = Math.floor(t),
      local = t - i;
    const x = clamp((local - 0.67) / 0.33),
      mix = i === 2 ? 0 : x * x * (3 - 2 * x);
    const active = mix > 0.5 ? Math.min(2, i + 1) : i;
    if (active !== currentChapter || force) {
      currentChapter = active;
      stage.dataset.chapter = String(active);
      panels.forEach((panel, n) => {
        panel.inert = n !== active;
        panel.setAttribute('aria-hidden', String(n !== active));
        panel.classList.toggle('active', n === active);
      });
      chapters.forEach((button, n) => {
        if (n === active) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
      title.textContent = [
        'A THOUGHT, TAKING SHAPE',
        'A DIFFERENT WAY OF SEEING',
        'THE ART OF A GOOD FOUNDATION',
      ][active];
    }
    panels.forEach((panel, n) => {
      let alpha = 0,
        shift = 0;
      if (n === i) {
        alpha = 1 - mix;
        shift = -mix;
      }
      if (n === i + 1) {
        alpha = mix;
        shift = 1 - mix;
      }
      panel.style.opacity = String(alpha);
      panel.style.visibility = alpha > 0.002 ? 'visible' : 'hidden';
      panel.style.transform = `translateY(${innerWidth <= 600 ? 0 : -50}%) translate3d(${shift * -30}px,${shift * 65}px,0)`;
      panel.style.filter = `blur(${Math.abs(shift) * 5}px)`;
    });
    position.textContent =
      String(Math.round(current * 100)).padStart(2, '0') + ' — 100';
    note.style.transform =
      innerWidth > 600
        ? `translateX(${-Math.sin(current * Math.PI) * 32}vw)`
        : 'none';
  }
  function applyMotion(enabled: boolean) {
    state.motion = enabled && !reduced.matches;
    document.documentElement.classList.toggle('motion-off', !state.motion);
    motionButton.setAttribute('aria-pressed', String(state.motion));
    motionButton.setAttribute(
      'aria-label',
      state.motion ? 'Turn motion off' : 'Turn motion on',
    );
    motionText.textContent = state.motion ? 'Motion on' : 'Motion off';
    if (!state.motion) {
      panels.forEach((panel) => {
        panel.inert = false;
        panel.removeAttribute('aria-hidden');
      });
      document
        .querySelectorAll<HTMLElement>('[data-parallax]')
        .forEach((el) => (el.style.translate = ''));
    }
    currentChapter = -1;
    updateTarget();
    render(true);
  }
  applyMotion(saved !== 'off');
  motionButton.addEventListener(
    'click',
    () => {
      applyMotion(!state.motion);
      try {
        localStorage.setItem(preferenceKey, state.motion ? 'on' : 'off');
      } catch {}
    },
    { signal },
  );
  reduced.addEventListener('change', () => applyMotion(!reduced.matches), {
    signal,
  });
  chapters.forEach((button, i) =>
    button.addEventListener(
      'click',
      () =>
        scrollTo({
          top:
            story.getBoundingClientRect().top +
            scrollY +
            (story.offsetHeight - innerHeight) * (i / 3 + 0.035),
          behavior: state.motion ? 'smooth' : 'instant',
        }),
      { signal },
    ),
  );
  let dirty = true;
  function onScroll() {
    updateTarget();
    progress.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    if (!state.motion) return;
    document
      .querySelectorAll<HTMLElement>(
        '.erp-art,.property-card,.commerce-art,.corporate-preview,.learning-art,.builder-art',
      )
      .forEach((el) => {
        const artwork = el.closest<HTMLElement>('.artwork');
        if (!artwork) return;
        const rect = artwork.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight)
          el.style.translate = `0 ${clamp((innerHeight * 0.5 - rect.top - rect.height * 0.5) * 0.07, -25, 25)}px`;
      });
  }
  window.addEventListener(
    'scroll',
    () => {
      dirty = true;
    },
    { passive: true, signal },
  );
  window.addEventListener(
    'resize',
    () => {
      dirty = true;
      updateTarget();
      render(true);
    },
    { passive: true, signal },
  );
  function tick(time: number) {
    frame = requestAnimationFrame(tick);
    if (document.hidden || time - lastFrame < 25) return;
    lastFrame = time;
    if (dirty) {
      dirty = false;
      onScroll();
    }
    render();
  }
  frame = requestAnimationFrame(tick);
  onScroll();
  let observer: IntersectionObserver | undefined;
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer?.unobserve(entry.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer?.observe(el));
  }
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    observer?.disconnect();
    document.documentElement.classList.remove('js-ready', 'motion-off');
    panels.forEach((panel) => {
      panel.inert = false;
      panel.removeAttribute('aria-hidden');
      panel.removeAttribute('style');
    });
  };
}

'use client';
import { cycleScreenshotIndex } from './selectors';
import { useState } from 'react';
import type { Screenshot } from './types';
export function ScreenshotGallery({ items }: { items: readonly Screenshot[] }) {
  const [index, setIndex] = useState(0);
  const shot = items[index];
  if (!shot) return null;
  const move = (delta: number) =>
    setIndex((current) => cycleScreenshotIndex(current, delta, items.length));
  return (
    <section
      className="screenshot-gallery"
      aria-labelledby="screenshots-heading"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="screenshots-heading">
        <h3 id="screenshots-heading">The website in action</h3>
        <span>
          {shot.src.includes('one-astc')
            ? 'FICTIONAL DEMO DATA'
            : 'WEBSITE SCREENSHOTS'}
        </span>
      </div>
      <figure className="screenshot-figure">
        <a
          href={shot.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open current screenshot at full size"
        >
          <img src={shot.src} alt={shot.alt} decoding="async" />
        </a>
        <figcaption>
          <span>{shot.label}</span>
          <span role="status" aria-live="polite">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
      <div
        className="screenshot-thumbnails"
        role="group"
        aria-label="Choose a project screenshot"
      >
        {items.map((item, i) => (
          <button
            key={item.src}
            type="button"
            className={i === index ? 'selected' : ''}
            aria-label={'Show ' + item.label.toLowerCase()}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <img src={item.src} alt="" loading="lazy" decoding="async" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div className="screenshot-controls">
        <button type="button" onClick={() => move(-1)}>
          Previous
        </button>
        <a href={shot.src} target="_blank" rel="noopener noreferrer">
          Open full size <span>+</span>
        </a>
        <button type="button" onClick={() => move(1)}>
          Next
        </button>
      </div>
    </section>
  );
}

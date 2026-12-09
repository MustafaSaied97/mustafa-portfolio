'use client';
import { useEffect, useRef } from 'react';
import { ScreenshotGallery } from './ScreenshotGallery';
import type { Project } from './types';
export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    return () => {
      document.body.classList.remove('dialog-open');
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={
        'project-dialog' +
        (project.screenshots?.length ? ' has-screenshots' : '')
      }
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== ref.current) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          onClose();
      }}
    >
      <button
        className="dialog-close"
        aria-label="Close project"
        onClick={onClose}
      >
        ×
      </button>
      <span className="small-label">{project.category}</span>
      <h2 id="project-title">{project.title}</h2>
      <p>{project.intro}</p>
      {project.screenshots && <ScreenshotGallery items={project.screenshots} />}
      <h3>The engineering behind it</h3>
      <ul>
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="dialog-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {project.url && (
        <a
          className="pill-button"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit website <span>+</span>
        </a>
      )}
    </dialog>
  );
}

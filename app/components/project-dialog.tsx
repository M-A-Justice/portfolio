'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Project } from '../content';
import ProjectDocuments from './project-documents';
import ProjectVideos from './project-videos';
import ProjectGallery from './project-gallery';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';

export default function ProjectDialog({
  selected,
  onClose,
}: {
  selected: Project | null;
  onClose: () => void;
}) {
  const projectGallery = selected?.gallery ?? selected?.screenshots;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) {
      dialogRef.current?.showModal();
      dialogRef.current?.scrollTo(0, 0);
      document.getElementById('project-title')?.focus();
    } else dialogRef.current?.close();
  }, [selected]);

  function closeProject() {
    dialogRef.current?.querySelectorAll('video').forEach((video) => video.pause());
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-title"
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href]',
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        closeProject();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            closeProject();
        }
      }}
    >
      {selected && (
        <>
          <button className="dialog-close" onClick={closeProject} aria-label="Close project">
            <X />
          </button>
          <span className="eyebrow orange">
            {selected.category} / {selected.context}
          </span>
          <h2 id="project-title" tabIndex={-1}>
            {selected.name}
          </h2>
          <Image
            className={projectGallery ? 'project-screenshot' : undefined}
            width={selected.imageWidth ?? 1000}
            height={selected.imageHeight ?? 600}
            sizes="(max-width: 720px) 90vw, 640px"
            src={selected.image}
            alt={selected.imageAlt ?? ''}
          />
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <p>{selected.detail}</p>
          {selected.buildDetails && (
            <section className="project-build-details" aria-labelledby="build-details-heading">
              <h3 id="build-details-heading">How it works.</h3>
              <div className="build-details-grid">
                {selected.buildDetails.map((detail) => (
                  <article key={detail.title}>
                    <h4>{detail.title}</h4>
                    <p>{detail.description}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          <p className="project-outcome">{selected.outcome}</p>
          <div className="dialog-tags">
            {selected.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ProjectDocuments selected={selected} />
          <ProjectVideos selected={selected} />
          <ProjectGallery selected={selected} />
          <p className="sample-note">
            {selected.mediaCredit ??
              (selected.screenshots
                ? `Professional work at Den Defenders. These are actual screenshots of ${selected.name}.`
                : 'Professional work at Den Defenders. Photography is illustrative, rather than a screenshot of the application.')}
          </p>
          <div className="dialog-actions">
            {selected.url && (
              <a
                href={selected.url}
                className="dialog-contact"
                target="_blank"
                rel="noopener noreferrer"
              >
                {selected.urlLabel ?? 'Visit project website'} <ArrowUpRight size={16} />
              </a>
            )}
            <a href="#contact" onClick={closeProject} className="dialog-contact">
              Talk about a project <ArrowRight size={16} />
            </a>
          </div>
        </>
      )}
    </dialog>
  );
}

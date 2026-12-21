import Image from 'next/image';
import type { Project } from '../content';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectGallery({ selected }: { selected: Project }) {
  const projectGallery = selected.gallery ?? selected.screenshots;
  return (
    projectGallery && (
      <section className="screenshot-section" aria-labelledby="screenshots-heading">
        <h3 id="screenshots-heading">A closer look.</h3>
        <p>
          {selected.galleryDescription ??
            'Application screens across desktop, tablet, and mobile. Select an image to view it at full size in a new tab.'}
        </p>
        <a
          className="screenshot-full-link"
          href={selected.image}
          target="_blank"
          rel="noopener noreferrer"
        >
          {selected.category === 'Making'
            ? 'View full-size project photo'
            : 'View full-size desktop screenshot'}{' '}
          <ArrowUpRight size={16} />
        </a>
        <div className="screenshot-gallery">
          {projectGallery.map((screenshot) => (
            <figure
              key={screenshot.src}
              className={screenshot.wide ? 'screenshot-wide' : undefined}
            >
              <a
                href={screenshot.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View full-size image: ${screenshot.caption} (opens in a new tab)`}
              >
                <Image
                  src={screenshot.src}
                  width={screenshot.width}
                  height={screenshot.height}
                  alt={screenshot.alt}
                  loading="lazy"
                  sizes={
                    screenshot.wide
                      ? '(max-width: 720px) 85vw, 640px'
                      : '(max-width: 420px) 80vw, (max-width: 720px) 40vw, 308px'
                  }
                />
              </a>
              <figcaption>{screenshot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    )
  );
}

import Image from 'next/image';
import type { Project } from '../content';
import { ArrowUpRight, Download } from 'lucide-react';

export default function ProjectDocuments({ selected }: { selected: Project }) {
  return (
    selected.documents && (
      <section className="project-documents" aria-labelledby="documents-heading">
        <h3 id="documents-heading">From inspection to deliverable.</h3>
        <p>
          Sample documents generated from a test job. The previews show the first page; open the PDF
          to see the complete document.
        </p>
        <div className="project-documents-grid">
          {selected.documents.map((document) => (
            <article className="document-card" key={document.src}>
              <a
                className="document-preview"
                href={document.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Preview ${document.title} PDF (opens in a new tab)`}
              >
                <Image
                  src={document.preview}
                  width={document.width}
                  height={document.height}
                  alt={`First page of the test-job ${document.title.toLowerCase()}`}
                  loading="lazy"
                  sizes="(max-width: 640px) 80vw, 300px"
                />
              </a>
              <h4>{document.title}</h4>
              <span className="document-meta">
                TEST JOB · PDF · {document.pages} {document.pages === 1 ? 'PAGE' : 'PAGES'} ·{' '}
                {Math.round(document.bytes / 1024)} KB
              </span>
              <p>{document.description}</p>
              <div className="document-actions">
                <a
                  href={document.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${document.title} PDF (opens in a new tab)`}
                >
                  View PDF <ArrowUpRight size={15} />
                </a>
                <a href={document.src} download aria-label={`Download ${document.title} PDF`}>
                  Download <Download size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    )
  );
}

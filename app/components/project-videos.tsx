import type { Project } from '../content';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectVideos({ selected }: { selected: Project }) {
  return (
    selected.videos && (
      <section className="project-demos" aria-labelledby="demos-heading">
        <h3 id="demos-heading">See it come to life.</h3>
        <p>
          {selected.videoDescription ??
            'Movement, lighting, and assembly tests from the build. These silent clips play on demand.'}
        </p>
        <div className="project-demos-grid">
          {selected.videos.map((video) => (
            <figure key={video.src}>
              <video
                controls
                muted
                playsInline
                preload="none"
                poster={video.poster}
                width={video.width}
                height={video.height}
                aria-label={video.caption}
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support this video. <a href={video.src}>Open the clip</a>.
              </video>
              <figcaption>{video.caption}</figcaption>
              <a
                className="demo-full-link"
                href={video.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${video.caption} video (opens in a new tab)`}
              >
                Open video <ArrowUpRight size={14} />
              </a>
            </figure>
          ))}
        </div>
      </section>
    )
  );
}

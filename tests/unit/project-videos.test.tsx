import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import ProjectVideos from '../../app/components/project-videos';
import { fullProject, project } from './fixtures';

it('renders nothing without videos', () => {
  const { container } = render(<ProjectVideos selected={project} />);
  expect(container).toBeEmptyDOMElement();
});
it('renders muted, inline, on-demand controls with a poster, MP4 source, caption, and fallback', () => {
  const { container, rerender } = render(<ProjectVideos selected={fullProject} />);
  const video = container.querySelector('video')!;
  expect(video).toHaveAccessibleName('Build demonstration');
  expect(video).toHaveProperty('muted', true);
  expect(video).toHaveAttribute('controls');
  expect(video).toHaveAttribute('playsinline');
  expect(video).toHaveAttribute('preload', 'none');
  expect(video).not.toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('poster', '/poster.webp');
  expect(video.querySelector('source')).toHaveAttribute('type', 'video/mp4');
  expect(video.querySelector('source')).toHaveAttribute('src', '/demo.mp4');
  expect(screen.getByRole('link', { name: 'Open the clip' })).toHaveAttribute('href', '/demo.mp4');
  expect(screen.getByRole('link', { name: /Open Build demonstration video/ })).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  );
  expect(screen.getByText(/These silent clips play on demand/)).toBeInTheDocument();
  rerender(
    <ProjectVideos
      selected={{ ...fullProject, videoDescription: 'Custom demonstration notes.' }}
    />,
  );
  expect(screen.getByText('Custom demonstration notes.')).toBeInTheDocument();
});

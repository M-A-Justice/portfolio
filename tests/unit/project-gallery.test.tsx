import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import ProjectGallery from '../../app/components/project-gallery';
import { fullProject, image, project } from './fixtures';

it('omits missing galleries', () => {
  const { container } = render(<ProjectGallery selected={project} />);
  expect(container).toBeEmptyDOMElement();
});
it('prefers gallery over screenshots and preserves dimensions, alt text, and full-size links', () => {
  const { container } = render(
    <ProjectGallery
      selected={{ ...fullProject, screenshots: [{ ...image, alt: 'Unused screenshot' }] }}
    />,
  );
  expect(screen.queryByAltText('Unused screenshot')).not.toBeInTheDocument();
  expect(screen.getAllByRole('img')).toHaveLength(2);
  expect(screen.getByText('The development gallery.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View full-size desktop screenshot/ })).toHaveAttribute(
    'href',
    project.image,
  );
  for (const [i, img] of screen.getAllByRole('img').entries()) {
    expect(img).toHaveAttribute('width', String(fullProject.gallery![i].width));
    expect(img).toHaveAttribute('height', String(fullProject.gallery![i].height));
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
  }
  expect(container.querySelectorAll('.screenshot-wide')).toHaveLength(0);
});
it('supports screenshots, wide images, default copy, and maker link labels', () => {
  const { container } = render(
    <ProjectGallery
      selected={{ ...project, category: 'Making', screenshots: [{ ...image, wide: true }] }}
    />,
  );
  expect(container.querySelector('.screenshot-wide')).toBeInTheDocument();
  expect(screen.getByText(/Application screens across desktop/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View full-size project photo/ })).toHaveAttribute(
    'href',
    project.image,
  );
  expect(screen.getByRole('img')).toHaveAttribute('sizes', '(max-width: 720px) 85vw, 640px');
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ProjectCard from '../../app/components/project-card';
import { project } from './fixtures';

it('renders project identity, category, tags, image, and invokes selection', async () => {
  const onSelect = vi.fn();
  render(<ProjectCard project={project} onSelect={onSelect} />);
  expect(screen.getByRole('img')).toHaveAttribute('alt', project.imageAlt);
  expect(screen.getByText('SOFTWARE')).toBeInTheDocument();
  expect(screen.getByText('React / Node.js')).toBeInTheDocument();
  const button = screen.getByRole('button', { name: project.name });
  expect(button).toHaveAttribute('aria-haspopup', 'dialog');
  await userEvent.click(button);
  expect(onSelect).toHaveBeenCalledExactlyOnceWith(project);
});
it('supports maker projects and decorative image fallbacks', () => {
  render(
    <ProjectCard
      project={{ ...project, category: 'Making', imageAlt: undefined }}
      onSelect={vi.fn()}
    />,
  );
  expect(screen.getByText('MAKING')).toBeInTheDocument();
  expect(screen.getByRole('presentation')).toHaveAttribute('alt', '');
});

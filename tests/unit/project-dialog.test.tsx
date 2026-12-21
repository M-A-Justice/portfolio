import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ProjectDialog from '../../app/components/project-dialog';
import { fullProject, image, project } from './fixtures';

it('stays closed without a selection, opens with initial focus, and closes when selection clears', () => {
  const { container, rerender } = render(<ProjectDialog selected={null} onClose={vi.fn()} />);
  expect(container.querySelector('dialog')).not.toHaveAttribute('open');
  rerender(<ProjectDialog selected={fullProject} onClose={vi.fn()} />);
  const dialog = screen.getByRole('dialog', { name: project.name });
  expect(dialog).toHaveAttribute('open');
  expect(screen.getByRole('heading', { name: project.name })).toHaveFocus();
  expect(dialog.scrollTo).toHaveBeenCalledWith(0, 0);
  for (const text of [
    project.title,
    project.description,
    project.detail,
    project.outcome,
    'Controller',
    'Custom lighting controller.',
    'React',
    'Node.js',
    fullProject.mediaCredit!,
  ])
    expect(dialog).toHaveTextContent(text);
  expect(within(dialog).getByRole('img', { name: 'Project cover' })).toHaveClass(
    'project-screenshot',
  );
  expect(screen.getByRole('link', { name: /Visit project website/ })).toHaveAttribute(
    'href',
    project.url,
  );
  expect(screen.getByRole('link', { name: /Visit project website/ })).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  );
  rerender(
    <ProjectDialog
      selected={{ ...fullProject, urlLabel: 'View source on GitHub' }}
      onClose={vi.fn()}
    />,
  );
  expect(screen.getByRole('link', { name: /View source on GitHub/ })).toHaveAttribute(
    'href',
    project.url,
  );
  rerender(<ProjectDialog selected={null} onClose={vi.fn()} />);
  expect(container.querySelector('dialog')).not.toHaveAttribute('open');
});
it('uses cover defaults, screenshot credit, and illustrative fallback without optional media or URL', () => {
  const basic = {
    ...project,
    url: null,
    imageAlt: undefined,
    imageWidth: undefined,
    imageHeight: undefined,
  };
  const { rerender } = render(<ProjectDialog selected={basic} onClose={vi.fn()} />);
  const imageElement = screen.getByRole('presentation');
  expect(imageElement).toHaveAttribute('width', '1000');
  expect(imageElement).toHaveAttribute('height', '600');
  expect(imageElement).not.toHaveClass('project-screenshot');
  expect(screen.queryByRole('link', { name: /Visit project website/ })).not.toBeInTheDocument();
  expect(screen.getByText(/Photography is illustrative/)).toBeInTheDocument();
  rerender(<ProjectDialog selected={{ ...basic, screenshots: [image] }} onClose={vi.fn()} />);
  expect(screen.getByText(/These are actual screenshots of Test project/)).toBeInTheDocument();
});
it.each(['button', 'cancel', 'contact', 'backdrop'] as const)(
  'closes via %s and pauses every video',
  async (method) => {
    const onClose = vi.fn();
    render(<ProjectDialog selected={fullProject} onClose={onClose} />);
    const dialog = screen.getByRole('dialog');
    if (method === 'button')
      await userEvent.click(screen.getByRole('button', { name: 'Close project' }));
    if (method === 'cancel') fireEvent(dialog, new Event('cancel', { cancelable: true }));
    if (method === 'contact')
      await userEvent.click(screen.getByRole('link', { name: /Talk about a project/ }));
    if (method === 'backdrop') fireEvent.click(dialog, { clientX: -1, clientY: -1 });
    expect(onClose).toHaveBeenCalledOnce();
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledOnce();
    expect(dialog).not.toHaveAttribute('open');
  },
);
it('does not dismiss clicks inside the bounds or inside child content', () => {
  const onClose = vi.fn();
  render(<ProjectDialog selected={project} onClose={onClose} />);
  const dialog = screen.getByRole('dialog');
  vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({
    left: 10,
    right: 100,
    top: 10,
    bottom: 100,
  } as DOMRect);
  fireEvent.click(dialog, { clientX: 50, clientY: 50 });
  fireEvent.click(screen.getByRole('heading', { name: project.name }));
  expect(onClose).not.toHaveBeenCalled();
});
it.each([
  { clientX: 101, clientY: 50 },
  { clientX: 50, clientY: 0 },
  { clientX: 50, clientY: 101 },
])('dismisses outside each remaining boundary: %o', (point) => {
  const onClose = vi.fn();
  render(<ProjectDialog selected={project} onClose={onClose} />);
  const dialog = screen.getByRole('dialog');
  vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({
    left: 10,
    right: 100,
    top: 10,
    bottom: 100,
  } as DOMRect);
  fireEvent.click(dialog, point);
  expect(onClose).toHaveBeenCalledOnce();
});
it('wraps Tab and Shift+Tab at focus boundaries without intercepting ordinary keyboard use', () => {
  render(<ProjectDialog selected={project} onClose={vi.fn()} />);
  const dialog = screen.getByRole('dialog');
  const first = screen.getByRole('button', { name: 'Close project' });
  const last = screen.getByRole('link', { name: /Talk about a project/ });
  first.focus();
  expect(fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: true })).toBe(false);
  expect(last).toHaveFocus();
  expect(fireEvent.keyDown(dialog, { key: 'Tab' })).toBe(false);
  expect(first).toHaveFocus();
  expect(fireEvent.keyDown(dialog, { key: 'Tab' })).toBe(true);
  expect(fireEvent.keyDown(dialog, { key: 'a' })).toBe(true);
  screen.getByRole('link', { name: /Visit project website/ }).focus();
  expect(fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: true })).toBe(true);
});

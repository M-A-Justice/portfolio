import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import Portfolio from '../../app/components/portfolio';
import { projects } from '../../app/content';
import { TestIntersectionObserver } from './setup';

it('composes every page and navigation landmark with an accessible skip link', () => {
  const { container } = render(<Portfolio />);
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
    'href',
    '#main-content',
  );
  expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1');
  expect(container.querySelectorAll('.page-panel')).toHaveLength(5);
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(container.querySelector('#home')).toHaveClass('is-active');
  expect(screen.getByRole('navigation', { name: 'Page navigation' })).toBeInTheDocument();
});
it('tracks only intersecting sections and disconnects observers on unmount', () => {
  const { container, unmount } = render(<Portfolio />);
  const observer = TestIntersectionObserver.instances.find((item) => item.options?.rootMargin)!;
  expect(observer.observe).toHaveBeenCalledTimes(5);
  const about = container.querySelector('#about')!;
  act(() => observer.emit(about, false));
  expect(about).not.toHaveClass('is-active');
  act(() => observer.emit(about, true));
  expect(about).toHaveClass('is-active');
  expect(within(screen.getByRole('banner')).getByRole('link', { name: 'About' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  unmount();
  expect(observer.disconnect).toHaveBeenCalledOnce();
});
it('connects project selection and dialog dismissal without resetting the work filter', async () => {
  const user = userEvent.setup();
  render(<Portfolio />);
  await user.click(screen.getByRole('button', { name: 'Making' }));
  const maker = projects.find((project) => project.category === 'Making')!;
  await user.click(screen.getByRole('button', { name: maker.name }));
  expect(screen.getByRole('dialog', { name: maker.name })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Close project' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Making' })).toHaveAttribute('aria-pressed', 'true');
});

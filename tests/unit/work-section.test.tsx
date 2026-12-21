import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import WorkSection from '../../app/components/work-section';
import { projects } from '../../app/content';

it('defaults to all projects with correct counts, copy, and selection', async () => {
  const onSelect = vi.fn();
  const { container, rerender } = render(<WorkSection isActive={false} onSelect={onSelect} />);
  expect(screen.getByRole('button', { name: 'All work' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Thoughtfully Engineered.');
  expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  expect(screen.getByRole('status')).toHaveTextContent(`${projects.length} projects shown.`);
  expect(container.querySelector('#work')).not.toHaveClass('is-active');
  for (const name of ['All work', 'Software', 'Making']) {
    const count = projects.filter((p) => name === 'All work' || p.category === name).length;
    expect(screen.getByRole('button', { name })).toHaveTextContent(String(count).padStart(2, '0'));
  }
  await userEvent.click(screen.getByRole('button', { name: projects[0].name }));
  expect(onSelect).toHaveBeenCalledWith(projects[0]);
  rerender(<WorkSection isActive onSelect={onSelect} />);
  expect(container.querySelector('#work')).toHaveClass('is-active');
});
it('filters both categories, announces results, and limits software copy to Software', async () => {
  const user = userEvent.setup();
  render(<WorkSection isActive onSelect={vi.fn()} />);
  for (const category of ['Software', 'Making', 'All work']) {
    await user.click(screen.getByRole('button', { name: category }));
    const expected = projects.filter((p) => category === 'All work' || p.category === category);
    expect(screen.getAllByRole('article')).toHaveLength(expected.length);
    for (const p of expected)
      expect(screen.getByRole('button', { name: p.name })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      `${expected.length} projects shown${category === 'All work' ? '.' : ` in ${category}.`}`,
    );
    if (category === 'Software') {
      expect(screen.getByText('BUILT TO SOLVE REAL PROBLEMS.')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
        'Measured by real impact.',
      );
    } else expect(screen.queryByText('BUILT TO SOLVE REAL PROBLEMS.')).not.toBeInTheDocument();
  }
  expect(
    within(screen.getByRole('group', { name: 'Filter projects' })).getAllByRole('button'),
  ).toHaveLength(3);
});

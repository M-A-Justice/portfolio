import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import ExperienceSection from '../../app/components/experience-section';

it('renders career history, education, dates, and measurable project outcomes', () => {
  const { container, rerender } = render(<ExperienceSection isActive={false} />);
  expect(
    screen.getByRole('heading', { name: 'Building. Teaching. Learning.' }),
  ).toBeInTheDocument();
  for (const text of [
    '95%',
    '98%',
    '~$3,500',
    '2022 — 2026',
    '2020 — 2022',
    'Den Defenders',
    'Computing For All',
    'Hack Reactor',
  ])
    expect(container).toHaveTextContent(text);
  expect(screen.getAllByRole('article')).toHaveLength(3);
  expect(container.querySelector('#experience')).not.toHaveClass('is-active');
  rerender(<ExperienceSection isActive />);
  expect(container.querySelector('#experience')).toHaveClass('is-active');
});

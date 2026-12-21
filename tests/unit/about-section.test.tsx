import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import AboutSection from '../../app/components/about-section';
import { makerSkills, profile } from '../../app/content';

it('preserves the About narrative, portrait, caption, and all maker skills', () => {
  const { container, rerender } = render(<AboutSection isActive={false} />);
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('bringing ideas to life.');
  expect(screen.getByRole('img', { name: 'Michael Justice' })).toHaveAttribute(
    'src',
    '/images/michael-justice-portrait.webp',
  );
  expect(screen.getByText(/FROM FIRST SKETCH/)).toHaveTextContent('TO FINAL DETAIL.');
  expect(screen.getByText(/intuitive interfaces/)).toBeInTheDocument();
  expect(screen.getByText(/attention to detail/)).toBeInTheDocument();
  for (const skill of makerSkills) expect(container).toHaveTextContent(skill);
  expect(container.querySelector('#about')).not.toHaveClass('is-active');
  rerender(<AboutSection isActive />);
  expect(container.querySelector('#about')).toHaveClass('is-active');
});
it('provides the resume download and safe professional profile links', () => {
  render(<AboutSection isActive />);
  const resume = screen.getByRole('link', { name: /Download resume/ });
  expect(resume).toHaveAttribute('href', profile.resume);
  expect(resume).toHaveAttribute('download');
  for (const name of ['GitHub', 'LinkedIn']) {
    const link = screen.getByRole('link', { name });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import HeroSection from '../../app/components/hero-section';

vi.mock('../../app/orbital-rings', () => ({ default: () => <div data-testid="astrolabe" /> }));
it('renders an accessible identity, introduction, astrolabe, and work anchor', () => {
  const { container, rerender } = render(<HeroSection isActive={false} />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Michael Justice');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Engineer&');
  expect(screen.getByText('A maker at heart.')).toBeInTheDocument();
  expect(screen.getByTestId('astrolabe')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'SCROLL TO EXPLORE' })).toHaveAttribute('href', '#work');
  expect(container.querySelector('#home')).not.toHaveClass('is-active');
  rerender(<HeroSection isActive />);
  expect(container.querySelector('#home')).toHaveClass('is-active');
});

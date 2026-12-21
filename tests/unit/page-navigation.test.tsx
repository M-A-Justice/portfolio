import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import PageNavigation from '../../app/components/page-navigation';

it('renders ordered section anchors with exactly one active location and updates it', () => {
  const { rerender } = render(<PageNavigation activePage="home" />);
  expect(screen.getAllByRole('link')).toHaveLength(5);
  for (const [i, id] of ['home', 'work', 'about', 'experience', 'contact'].entries()) {
    const link = screen.getByRole('link', { name: new RegExp(`Page ${i + 1}:`) });
    expect(link).toHaveAttribute('href', `#${id}`);
  }
  expect(screen.getByRole('link', { name: 'Page 1: Home' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  rerender(<PageNavigation activePage="about" />);
  expect(screen.getByRole('link', { name: 'Page 1: Home' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: 'Page 3: About' })).toHaveAttribute(
    'aria-current',
    'location',
  );
});

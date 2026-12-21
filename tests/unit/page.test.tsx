import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import Home from '../../app/page';

vi.mock('../../app/components/portfolio', () => ({
  default: () => <main>Portfolio route content</main>,
}));
it('renders the portfolio at the root route', () => {
  render(<Home />);
  expect(screen.getByRole('main')).toHaveTextContent('Portfolio route content');
});

import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import SiteFooter from '../../app/components/site-footer';

it('provides branded and explicit return-home links in the footer landmark', () => {
  render(<SiteFooter />);
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(screen.getAllByRole('link')).toHaveLength(2);
  for (const link of screen.getAllByRole('link')) expect(link).toHaveAttribute('href', '#home');
  expect(screen.getByRole('link', { name: /BACK TO TOP/ })).toBeInTheDocument();
});

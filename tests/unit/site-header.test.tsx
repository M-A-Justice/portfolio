import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import SiteHeader from '../../app/components/site-header';
import { profile } from '../../app/content';

it('renders home, navigation, external contact, and a downloadable resume', () => {
  render(<SiteHeader activePage="work" />);
  expect(screen.getByRole('link', { name: 'Michael Justice home' })).toHaveAttribute(
    'href',
    '#home',
  );
  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', profile.resume);
  expect(screen.getByRole('link', { name: /Resume/ })).toHaveAttribute('download');
});
it('opens, toggles, closes on navigation, and restores menu focus on Escape', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<SiteHeader activePage="home" />);
  const menu = screen.getByRole('button', { name: 'Open menu' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  await user.click(menu);
  expect(menu).toHaveAccessibleName('Close menu');
  await user.click(menu);
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  for (const name of ['About', /Resume/, /Let’s talk/]) {
    await user.click(menu);
    const link = screen.getByRole('link', { name });
    // jsdom has no download/navigation implementation; still dispatch the real click handler.
    if (link.hasAttribute('download'))
      link.addEventListener('click', (event) => event.preventDefault(), { once: true });
    await user.click(link);
    expect(menu).toHaveAttribute('aria-expanded', 'false');
  }
  await user.click(menu);
  screen.getByRole('link', { name: 'Work' }).focus();
  await user.keyboard('{Escape}');
  expect(menu).toHaveFocus();
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  await user.keyboard('{Escape}');
  await user.keyboard('a');
  rerender(<SiteHeader activePage="contact" />);
  expect(screen.getByRole('link', { name: /Let’s talk/ })).toHaveAttribute(
    'aria-current',
    'location',
  );
});

import { act, fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import ContactSection from '../../app/components/contact-section';
import { profile } from '../../app/content';

function clipboard(writeText = vi.fn().mockResolvedValue(undefined)) {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
  return writeText;
}
it('renders contact destinations, safe social links, and active section state', () => {
  const { container, rerender } = render(<ContactSection isActive={false} />);
  expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
    'href',
    `mailto:${profile.email}`,
  );
  expect(screen.getByRole('link', { name: `Email ${profile.name}` })).toHaveAttribute(
    'href',
    `mailto:${profile.email}`,
  );
  for (const name of ['GitHub', 'LinkedIn']) {
    expect(screen.getByRole('link', { name })).toHaveAttribute('rel', 'noopener noreferrer');
  }
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  expect(container.querySelector('#contact')).not.toHaveClass('is-active');
  rerender(<ContactSection isActive />);
  expect(container.querySelector('#contact')).toHaveClass('is-active');
});
it('copies the email, announces success, resets after five seconds, and restarts the timer', async () => {
  vi.useFakeTimers();
  const writeText = clipboard();
  render(<ContactSection isActive />);
  const button = screen.getByRole('button', { name: 'Copy email address' });
  await act(async () => {
    fireEvent.click(button);
  });
  expect(writeText).toHaveBeenCalledWith(profile.email);
  expect(screen.getByRole('status')).toHaveTextContent('Copied!');
  act(() => {
    vi.advanceTimersByTime(4000);
  });
  await act(async () => {
    fireEvent.click(button);
  });
  act(() => {
    vi.advanceTimersByTime(1000);
  });
  expect(screen.getByRole('status')).toHaveTextContent('Copied!');
  act(() => {
    vi.advanceTimersByTime(4000);
  });
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});
it('announces clipboard failure and clears pending feedback on unmount', async () => {
  vi.useFakeTimers();
  clipboard(vi.fn().mockRejectedValue(new Error('Denied')));
  const { unmount } = render(<ContactSection isActive />);
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }));
  });
  expect(screen.getByRole('status')).toHaveTextContent('Copy unavailable.');
  expect(vi.getTimerCount()).toBe(1);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
it('handles a browser without a clipboard API', async () => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
  render(<ContactSection isActive />);
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }));
  });
  expect(screen.getByRole('status')).toHaveTextContent('Select the email address');
});

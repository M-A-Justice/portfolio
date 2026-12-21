import { act, render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import OrbitalRings from '../../app/orbital-rings';
import { makerSkills } from '../../app/content';
import { frames, motion, TestIntersectionObserver, TestResizeObserver } from './setup';

function runFrame(time: number) {
  const [id, callback] = [...frames][0];
  frames.delete(id);
  act(() => callback(time));
}
it('renders three decorative skill rings with stable rounded geometry and unique SVG references', () => {
  const html = renderToStaticMarkup(<OrbitalRings />);
  const lengths = [...html.matchAll(/textLength="([^"]+)"/g)].map((match) => match[1]);
  expect(lengths).toHaveLength(3);
  for (const length of lengths) expect(length).toMatch(/^\d+\.\d{2}$/);
  const { container } = render(
    <>
      <OrbitalRings />
      <OrbitalRings />
    </>,
  );
  const ids = [...container.querySelectorAll('path')].map((path) => path.id);
  expect(new Set(ids).size).toBe(6);
  for (const label of container.querySelectorAll('textPath')) {
    expect(ids).toContain(label.getAttribute('href')!.slice(1));
    expect(label).toHaveTextContent('•');
  }
  for (const skill of makerSkills) expect(container).toHaveTextContent(skill);
  expect(container.querySelector('.orbital')).toHaveAttribute('aria-hidden', 'true');
});
it('animates, pauses offscreen and in hidden tabs, responds to reduced motion, and cleans up', () => {
  const { container, unmount } = render(<OrbitalRings />);
  const path = container.querySelector('path')!;
  const initial = path.getAttribute('d');
  runFrame(performance.now() + 5000);
  expect(path.getAttribute('d')).not.toBe(initial);
  const observer = TestIntersectionObserver.instances[0];
  act(() => observer.emit(container.querySelector('svg')!, false));
  expect(frames.size).toBe(0);
  act(() => observer.emit(container.querySelector('svg')!, true));
  expect(frames.size).toBe(1);
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
  act(() => document.dispatchEvent(new Event('visibilitychange')));
  expect(frames.size).toBe(0);
  hidden.mockReturnValue(false);
  act(() => document.dispatchEvent(new Event('visibilitychange')));
  expect(frames.size).toBe(1);
  Object.defineProperty(motion, 'matches', { configurable: true, value: true });
  act(() => motion.dispatchEvent(new Event('change')));
  expect(path.getAttribute('d')).toBe(initial);
  expect(frames.size).toBe(0);
  const removeMotion = vi.spyOn(motion, 'removeEventListener');
  const removeVisibility = vi.spyOn(document, 'removeEventListener');
  unmount();
  expect(observer.disconnect).toHaveBeenCalledOnce();
  expect(removeMotion).toHaveBeenCalledWith('change', expect.any(Function));
  expect(removeVisibility).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
});
it('starts still for reduced motion and anchors on the ampersand after resizing', () => {
  Object.defineProperty(motion, 'matches', { configurable: true, value: true });
  let anchorLeft = 200;
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    return this.classList.contains('ampersand')
      ? ({ left: anchorLeft, top: 100, width: 60, height: 80 } as DOMRect)
      : ({ left: 20, top: 30, width: 600, height: 500 } as DOMRect);
  });
  const { container, unmount } = render(
    <div>
      <span className="ampersand">&</span>
      <OrbitalRings />
    </div>,
  );
  const orbit = container.querySelector<HTMLElement>('.orbital')!;
  expect(orbit.style.getPropertyValue('--orbital-center-x')).toBe('210px');
  expect(orbit.style.getPropertyValue('--orbital-center-y')).toBe('110px');
  expect(orbit.style.getPropertyValue('--orbital-anchored-size')).toBe('240px');
  expect(frames.size).toBe(0);
  anchorLeft = 280;
  const observer = TestResizeObserver.instances[0];
  act(() => observer.emit());
  expect(orbit.style.getPropertyValue('--orbital-center-x')).toBe('290px');
  unmount();
  expect(observer.disconnect).toHaveBeenCalledOnce();
});

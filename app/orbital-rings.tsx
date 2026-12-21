'use client';

import { useEffect, useId, useRef } from 'react';
import { makerSkills } from './content';

const rings = [
  {
    radius: 215,
    duration: 60,
    phase: 0.3,
    direction: 1,
    repetitions: 2,
    skills: [
      'JavaScript',
      'React',
      'Redux',
      'Next.js',
      'HTML',
      'CSS',
      'Styled Components',
      'TailwindCSS',
    ],
  },
  {
    radius: 189,
    duration: 48,
    phase: 1.2,
    direction: -1,
    repetitions: 1,
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'PostgreSQL',
      'AWS',
      'Docker',
      'CI/CD',
      'CircleCI',
      'Git',
      'GitHub',
      'Jest',
      'Enzyme',
      'Sentry',
    ],
  },
  {
    radius: 163,
    duration: 72,
    phase: 2.3,
    direction: 1,
    repetitions: 1,
    skills: makerSkills,
  },
];

function projectRing(seconds: number, ring: (typeof rings)[number]) {
  const turn = (seconds / ring.duration) * Math.PI * 2;
  // Bounded tilts preserve the 3D effect without making a hoop vanish edge-on.
  const tilt = Math.sin(turn + ring.phase);
  const pitch = tilt;
  const yaw = tilt * 0.75;
  const roll = turn * ring.direction + ring.phase;
  const project = (angle: number) => {
    const x = Math.cos(angle) * ring.radius;
    const y = Math.sin(angle) * ring.radius;
    const tiltedY = y * Math.cos(pitch);
    const tiltedZ = y * Math.sin(pitch);
    const tiltedX = x * Math.cos(yaw) + tiltedZ * Math.sin(yaw);
    const depth = -x * Math.sin(yaw) + tiltedZ * Math.cos(yaw);
    const scale = 900 / (900 - depth);
    return {
      x: (tiltedX * Math.cos(roll) - tiltedY * Math.sin(roll)) * scale,
      y: (tiltedX * Math.sin(roll) + tiltedY * Math.cos(roll)) * scale,
    };
  };
  const points = Array.from({ length: 128 }, (_, index) => project((index / 128) * Math.PI * 2));
  const length = points.reduce((total, point, index) => {
    const next = points[(index + 1) % points.length];
    return total + Math.hypot(next.x - point.x, next.y - point.y);
  }, 0);
  const path = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)},${point.y.toFixed(2)}`)
    .join(' ');
  // Serialize consistently across server and browser math implementations.
  return { path: `${path} Z`, textLength: (length * 0.98).toFixed(2) };
}

export default function OrbitalRings() {
  const orbitId = useId();
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGPathElement>('.orbital-ring');
    const textPaths = svg.querySelectorAll<SVGTextPathElement>('.orbital-skills textPath');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;
    const start = performance.now();
    const draw = (seconds: number) => {
      rings.forEach((ring, index) => {
        const geometry = projectRing(seconds, ring);
        paths[index]?.setAttribute('d', geometry.path);
        textPaths[index]?.setAttribute('textLength', geometry.textLength);
      });
    };
    const animate = (time: number) => {
      draw((time - start) / 1000);
      frame = requestAnimationFrame(animate);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) draw(0);
      else if (visible && !document.hidden) frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(svg);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    const orbit = svgRef.current?.parentElement;
    const container = orbit?.parentElement;
    const ampersand = container?.querySelector<HTMLElement>('.ampersand');
    if (!orbit || !container || !ampersand) return;
    const center = () => {
      const bounds = container.getBoundingClientRect();
      const anchor = ampersand.getBoundingClientRect();
      const x = anchor.left + anchor.width / 2 - bounds.left;
      const y = anchor.top + anchor.height / 2 - bounds.top;
      orbit.style.setProperty('--orbital-center-x', `${x}px`);
      orbit.style.setProperty('--orbital-center-y', `${y}px`);
      // Keep the centered globe inside the hero on tablet and desktop screens.
      const size = Math.min(430, Math.max(240, Math.min(y, bounds.height - y) * 2 - 16));
      orbit.style.setProperty('--orbital-anchored-size', `${size}px`);
    };
    const observer = new ResizeObserver(center);
    observer.observe(container);
    observer.observe(ampersand);
    center();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="orbital" aria-hidden="true">
      <svg ref={svgRef} className="orbital-svg" viewBox="-250 -250 500 500" focusable="false">
        <defs>
          {rings.map((ring, index) => (
            <path
              key={index}
              id={`${orbitId}-ring-${index}`}
              className="orbital-ring"
              d={projectRing(0, ring).path}
            />
          ))}
        </defs>
        {rings.map((ring, ringIndex) => (
          <g key={ringIndex} className={`orbital-skills orbital-skills-${ringIndex}`}>
            <text>
              <textPath
                href={`#${orbitId}-ring-${ringIndex}`}
                startOffset="1%"
                textLength={projectRing(0, ring).textLength}
                lengthAdjust="spacingAndGlyphs"
              >
                {Array.from({ length: ring.repetitions }, () => ring.skills.join(' • ')).join(
                  ' • ',
                ) + ' • '}
              </textPath>
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

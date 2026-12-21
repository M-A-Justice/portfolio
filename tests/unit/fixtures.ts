import type { Project } from '../../app/content';

export const image = {
  src: '/sample.webp',
  alt: 'Sample project screen',
  caption: 'Desktop / Sample',
  width: 1200,
  height: 800,
};
export const project: Project = {
  id: 'test',
  title: 'A useful project',
  name: 'Test project',
  category: 'Software',
  context: 'Test organization',
  tags: ['React', 'Node.js'],
  image: '/cover.webp',
  imageAlt: 'Project cover',
  imageWidth: 1200,
  imageHeight: 800,
  className: 'test-project',
  description: 'Project summary.',
  detail: 'Project details.',
  outcome: 'A useful result.',
  url: 'https://example.com',
};
export const fullProject: Project = {
  ...project,
  gallery: [image, { ...image, src: '/portrait.webp', width: 600, height: 900, wide: false }],
  galleryDescription: 'The development gallery.',
  mediaCredit: 'Original project images.',
  buildDetails: [{ title: 'Controller', description: 'Custom lighting controller.' }],
  documents: [
    {
      title: 'Report',
      description: 'Sample report.',
      src: '/report.pdf',
      preview: '/report.webp',
      width: 600,
      height: 800,
      pages: 1,
      bytes: 2048,
    },
    {
      title: 'Proposal',
      description: 'Sample proposal.',
      src: '/proposal.pdf',
      preview: '/proposal.webp',
      width: 600,
      height: 800,
      pages: 3,
      bytes: 4096,
    },
  ],
  videos: [
    {
      src: '/demo.mp4',
      poster: '/poster.webp',
      caption: 'Build demonstration',
      width: 1280,
      height: 720,
    },
  ],
};

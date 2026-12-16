export const profile = {
  name: 'Michael Justice',
  email: 'michaelallenjustice@gmail.com',
  github: 'https://github.com/M-A-Justice',
  linkedin: 'https://www.linkedin.com/in/michael-justice',
  resume: '/resume/michael-justice-resume.pdf',
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  wide?: boolean;
};

export type Project = {
  id: string;
  title: string;
  name: string;
  category: string;
  context: string;
  tags: string[];
  image: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  screenshots?: ProjectScreenshot[];
  className: string;
  description: string;
  detail: string;
  outcome: string;
  url: string | null;
};

export const projects: Project[] = [
  {
    id: '01',
    title: 'From choice to custom.',
    name: 'Security Door Configurator',
    category: 'Software',
    context: 'Den Defenders',
    tags: ['AWS', 'Docker', 'CI/CD'],
    image: '/images/door-configurator/desktop-configurator.webp',
    imageAlt:
      'Desktop security door configurator showing a live door preview, design options, and a door summary.',
    imageWidth: 1377,
    imageHeight: 1180,
    className: 'configurator',
    screenshots: [
      {
        src: '/images/door-configurator/tablet-configurator.webp',
        width: 765,
        height: 1022,
        alt: 'Tablet layout with a custom ivy-pattern door preview above configuration controls and a save summary.',
        caption: 'Tablet / Preview, configuration, and save summary',
        wide: true,
      },
      {
        src: '/images/door-configurator/single-door-mobile.webp',
        width: 373,
        height: 665,
        alt: 'Mobile configurator showing a single security door and controls for scene and door style.',
        caption: 'Mobile / Single-door configuration',
      },
      {
        src: '/images/door-configurator/french-doors-mobile.webp',
        width: 372,
        height: 666,
        alt: 'Mobile configurator showing French security doors in a home facade and the selected French Doors option.',
        caption: 'Mobile / French doors and facade selection',
      },
      {
        src: '/images/door-configurator/design-selection-mobile.webp',
        width: 372,
        height: 665,
        alt: 'Mobile door design gallery with an ivy-pattern design applied to the live preview.',
        caption: 'Mobile / Design selection and live preview',
      },
      {
        src: '/images/door-configurator/door-summary-mobile.webp',
        width: 372,
        height: 665,
        alt: 'Mobile door summary listing door style, type, colors, design, and hardware finish, with a Save Door action.',
        caption: 'Mobile / Configuration summary and save action',
      },
    ],
    description:
      'An interactive configurator that lets customers design custom security doors and connects prospective buyers with the sales team.',
    detail:
      'Architected and developed the product experience and deployed a complete AWS CI/CD pipeline using GitHub, CodePipeline, Docker, ECR, ECS, Application Load Balancers, and S3.',
    outcome: 'Connected custom product design with lead generation and automated deployment.',
    url: 'https://dendefenders.com/design-your-door/',
  },
  {
    id: '02',
    title: 'Less waiting. More doing.',
    name: 'Bear Hands Pro',
    category: 'Software',
    context: 'Den Defenders',
    tags: ['MongoDB', 'Sentry', 'Performance'],
    image: '/images/code-workspace.jpg',
    className: 'notes',
    description:
      'Production engineering focused on faster data access, application reliability, and resolving distributed application failures.',
    detail:
      'Rewrote nested MongoDB query logic and indexing strategies to reduce backend data retrieval times by 95%. Configured full-stack monitoring and alerting through Sentry, reaching 98% crash-free production sessions, and guided technical direction as the primary engineering resource.',
    outcome: '95% reduction in backend data retrieval time. 98% crash-free production sessions.',
    url: 'https://bearhandspro.com',
  },
  {
    id: '03',
    title: 'A clearer view of the data.',
    name: 'Grizzly Gauge',
    category: 'Software',
    context: 'Den Defenders',
    tags: ['React / Redux', 'Node.js / Express', 'MongoDB'],
    image: '/images/electronics.jpg',
    className: 'hardware',
    description:
      'An end-to-end application pairing responsive, interactive data dashboards with a scalable backend.',
    detail:
      'Architected React and Redux interfaces with reusable components and Styled Components. Built REST APIs in Node.js and Express to translate client requests into secure database transactions in MongoDB.',
    outcome: 'Delivered frontend architecture, backend APIs, and database integration.',
    url: null,
  },
  {
    id: '04',
    title: 'A better interview workflow.',
    name: 'Video Interview Platform',
    category: 'Software',
    context: 'Den Defenders',
    tags: ['Next.js', 'AWS S3', 'Automation'],
    image: '/images/software-workspace.jpg',
    className: 'software',
    description:
      'A custom video interview application with automated storage, immediate playback, and candidate email workflows.',
    detail:
      'Designed and developed the Next.js application with AWS S3 integration. Automated candidate communications and interview management, eliminating reliance on third-party software and reducing company costs by approximately $3,500 per month.',
    outcome: 'Approximately $3,500 per month saved by replacing third-party software.',
    url: null,
  },
];

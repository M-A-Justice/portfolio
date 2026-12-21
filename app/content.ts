export const profile = {
  name: 'Michael Justice',
  email: 'michaelallenjustice@gmail.com',
  github: 'https://github.com/M-A-Justice',
  linkedin: 'https://www.linkedin.com/in/michael-justice',
  resume: '/resume/michael-justice-resume.pdf',
};

export const makerSkills = [
  'Fusion 360',
  'Blender',
  '3D printing',
  'Soldering',
  'Sewing',
  'Electronics engineering',
  'Animatronics',
];

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  wide?: boolean;
};

export type ProjectDocument = {
  title: string;
  description: string;
  src: string;
  preview: string;
  width: number;
  height: number;
  pages: number;
  bytes: number;
};

export type ProjectVideo = {
  src: string;
  poster: string;
  caption: string;
  width: number;
  height: number;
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
  gallery?: ProjectScreenshot[];
  galleryDescription?: string;
  mediaCredit?: string;
  videos?: ProjectVideo[];
  videoDescription?: string;
  documents?: ProjectDocument[];
  buildDetails?: { title: string; description: string }[];
  className: string;
  description: string;
  detail: string;
  outcome: string;
  url: string | null;
  urlLabel?: string;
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
      'I architected and developed the configurator, connecting custom door design to the sales team through lead-generation functionality. I also designed and deployed its AWS CI/CD pipeline, using GitHub and CodePipeline to deliver Docker containers through ECR and ECS, with Application Load Balancers and S3 supporting the application.',
    buildDetails: [
      {
        title: 'Product ownership',
        description:
          'Built the customer-facing configuration experience and the lead-generation flow that connects a selected door design with the sales team.',
      },
      {
        title: 'Application delivery',
        description:
          'Implemented the deployment pipeline as well as the product, taking the application from source control through container builds to AWS delivery.',
      },
    ],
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
    image: '/images/bear-hands-pro/desktop-reports-dashboard.webp',
    imageAlt:
      'Bear Hands Pro reports dashboard with inspection statuses, report checks, callbacks, and search controls.',
    imageWidth: 1963,
    imageHeight: 1300,
    className: 'bear-hands-pro',
    documents: [
      {
        title: 'Inspection report',
        description:
          'A six-page test-job report with inspection details, overview photos, and findings.',
        src: '/documents/bear-hands-pro/test-job-inspection-report.pdf',
        preview: '/images/bear-hands-pro/test-job-inspection-report-preview.webp',
        width: 1200,
        height: 1553,
        pages: 6,
        bytes: 286284,
      },
      {
        title: 'Repair proposal',
        description: 'A test-job proposal presenting recommended repairs and itemized pricing.',
        src: '/documents/bear-hands-pro/test-job-repair-proposal.pdf',
        preview: '/images/bear-hands-pro/test-job-repair-proposal-preview.webp',
        width: 1200,
        height: 1553,
        pages: 1,
        bytes: 259998,
      },
    ],
    screenshots: [
      {
        src: '/images/bear-hands-pro/desktop-inspection-form.webp',
        width: 1965,
        height: 1302,
        alt: 'Desktop inspection workflow with job lookup, client information, and appliance overview fields.',
        caption: 'Desktop / Inspection setup and client information',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/desktop-company-settings.webp',
        width: 1965,
        height: 1300,
        alt: 'Company settings with report preferences, inspection types, and a reorderable inspection checklist.',
        caption: 'Desktop / Company preferences and inspection configuration',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/desktop-marketing.webp',
        width: 1963,
        height: 1300,
        alt: 'Bear Hands Pro marketing page introducing chimney inspection software and report generation.',
        caption: 'Desktop / Public-facing product website',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/tablet-reports-dashboard.webp',
        width: 766,
        height: 1024,
        alt: 'Tablet reports dashboard with inspection status columns, filters, search, and a horizontally scrollable table.',
        caption: 'Tablet / Reports dashboard',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/tablet-inspection-form.webp',
        width: 764,
        height: 1022,
        alt: 'Tablet inspection form with progress navigation, job lookup, and stacked client information fields.',
        caption: 'Tablet / Inspection workflow',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/tablet-company-settings.webp',
        width: 766,
        height: 1023,
        alt: 'Tablet company settings with organization details and reporting preference switches.',
        caption: 'Tablet / Company settings',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/tablet-marketing.webp',
        width: 765,
        height: 1022,
        alt: 'Tablet marketing page showing the chimney inspection product introduction and responsive device imagery.',
        caption: 'Tablet / Product website',
        wide: true,
      },
      {
        src: '/images/bear-hands-pro/mobile-reports-dashboard.webp',
        width: 370,
        height: 663,
        alt: 'Mobile reports dashboard with compact search, report tabs, and a scrollable inspection table.',
        caption: 'Mobile / Reports dashboard',
      },
      {
        src: '/images/bear-hands-pro/mobile-inspection-form.webp',
        width: 373,
        height: 666,
        alt: 'Mobile inspection workflow showing progress controls, job lookup, and client details.',
        caption: 'Mobile / Inspection setup',
      },
      {
        src: '/images/bear-hands-pro/mobile-company-settings.webp',
        width: 371,
        height: 666,
        alt: 'Mobile company settings with organization information and report configuration fields.',
        caption: 'Mobile / Company settings',
      },
      {
        src: '/images/bear-hands-pro/mobile-marketing.webp',
        width: 372,
        height: 664,
        alt: 'Mobile Bear Hands Pro website with product introduction, a demo call to action, and stacked benefit sections.',
        caption: 'Mobile / Product website',
      },
    ],
    description:
      'Production engineering for a chimney inspection and reporting platform, focused on faster data access, application reliability, and resolving distributed application failures.',
    detail:
      'As the primary engineering resource, I diagnosed production bottlenecks and distributed application failures. I rewrote nested MongoDB query logic and indexing strategies, reducing backend data retrieval time by 95%. I also configured full-stack Sentry monitoring and alerting, with the application reaching 98% crash-free production sessions.',
    buildDetails: [
      {
        title: 'Database performance',
        description:
          'Reworked nested queries and index strategies around the data the application needed, reducing backend retrieval time by 95%.',
      },
      {
        title: 'Production reliability',
        description:
          'Connected frontend and backend monitoring through Sentry and configured alerting to help diagnose failures, with the application reaching 98% crash-free production sessions.',
      },
    ],
    outcome: '95% reduction in backend data retrieval time. 98% crash-free production sessions.',
    url: 'https://bearhandspro.com',
  },
  {
    id: '03',
    title: 'Inspections, organized by project.',
    name: 'Grizzly Gauge',
    category: 'Software',
    context: 'Den Defenders',
    tags: ['React / Redux', 'Node.js / Express', 'MongoDB'],
    image: '/images/grizzly-gauge/desktop-dashboard-orange.webp',
    className: 'grizzly-gauge',
    description:
      'An internal security door inspection tool adapted from Bear Hands Pro into a project-based workflow, designed to reduce costly mistakes from pen-and-paper inspections.',
    detail:
      'I designed the adaptation of Bear Hands Pro for security door inspections, introducing a cart/project page between the dashboard and inspection forms. I built React and Redux interfaces and Node.js and Express REST APIs backed by MongoDB. Grouping inspections by project gave the team a structured alternative to paper records, with reducing inspection mistakes and product losses as the business goal.',
    buildDetails: [
      {
        title: 'Adapting an existing platform',
        description:
          'Reused the inspection foundation while introducing a project layer to organize related inspections between the dashboard and individual forms.',
      },
      {
        title: 'A workflow across the stack',
        description:
          'Connected state-driven React and Redux interfaces to Express REST APIs and MongoDB records to support project-based inspections and help reduce paper inspection errors.',
      },
    ],
    outcome:
      'A project-based internal inspection workflow designed to reduce errors and material waste from paper inspections.',
    url: null,
    imageAlt: 'Grizzly Gauge Desktop: Inspection dashboard',
    imageWidth: 1983,
    imageHeight: 1301,
    documents: [
      {
        title: 'Internal proposal',
        description:
          'A two-page sample internal security door order form with inspection and installation details.',
        src: '/documents/grizzly-gauge/internal-proposal.pdf',
        preview: '/images/grizzly-gauge/internal-proposal-preview.webp',
        width: 1200,
        height: 1698,
        pages: 2,
        bytes: 74572,
      },
      {
        title: 'Vendor proposal',
        description:
          'A one-page sample vendor security door order form with product specifications.',
        src: '/documents/grizzly-gauge/vendor-proposal.pdf',
        preview: '/images/grizzly-gauge/vendor-proposal-preview.webp',
        width: 1200,
        height: 1698,
        pages: 1,
        bytes: 70315,
      },
    ],
    screenshots: [
      {
        src: '/images/grizzly-gauge/desktop-project-cart.webp',
        width: 1980,
        height: 1297,
        alt: 'Grizzly Gauge Desktop: Project cart',
        caption: 'Desktop / Project cart',
        wide: true,
      },
      {
        src: '/images/grizzly-gauge/desktop-inspection-form.webp',
        width: 1965,
        height: 1302,
        alt: 'Grizzly Gauge Desktop: Security door inspection form',
        caption: 'Desktop / Security door inspection form',
        wide: true,
      },
      {
        src: '/images/grizzly-gauge/mobile-dashboard.webp',
        width: 370,
        height: 664,
        alt: 'Grizzly Gauge Mobile: Inspection dashboard',
        caption: 'Mobile / Inspection dashboard',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/tablet-project-list.webp',
        width: 766,
        height: 1019,
        alt: 'Grizzly Gauge Tablet: Project list',
        caption: 'Tablet / Project list',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/tablet-project-cart.webp',
        width: 765,
        height: 1020,
        alt: 'Grizzly Gauge Tablet: Project cart',
        caption: 'Tablet / Project cart',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/mobile-project-cart-detail.webp',
        width: 374,
        height: 666,
        alt: 'Grizzly Gauge Mobile: Project items and completion status',
        caption: 'Mobile / Project items and completion status',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/tablet-inspection-measurements.webp',
        width: 763,
        height: 1021,
        alt: 'Grizzly Gauge Tablet: Product details and measurements',
        caption: 'Tablet / Product details and measurements',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/mobile-inspection-form.webp',
        width: 373,
        height: 667,
        alt: 'Grizzly Gauge Mobile: Product and installation details',
        caption: 'Mobile / Product and installation details',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/desktop-sign-in.webp',
        width: 1963,
        height: 1300,
        alt: 'Grizzly Gauge Desktop: Sign in',
        caption: 'Desktop / Sign in',
        wide: true,
      },
      {
        src: '/images/grizzly-gauge/mobile-sign-in.webp',
        width: 374,
        height: 661,
        alt: 'Grizzly Gauge Mobile: Sign in',
        caption: 'Mobile / Sign in',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/tablet-sign-in.webp',
        width: 766,
        height: 1022,
        alt: 'Grizzly Gauge Tablet: Sign in',
        caption: 'Tablet / Sign in',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/desktop-company-settings.webp',
        width: 1965,
        height: 1300,
        alt: 'Grizzly Gauge Desktop: Company settings, with other users’ email addresses blurred for privacy',
        caption: 'Desktop / Company settings',
        wide: true,
      },
      {
        src: '/images/grizzly-gauge/tablet-company-users.webp',
        width: 765,
        height: 1024,
        alt: 'Grizzly Gauge Tablet: Company users, with other users’ email addresses blurred for privacy',
        caption: 'Tablet / Company users',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/mobile-company-settings.webp',
        width: 371,
        height: 666,
        alt: 'Grizzly Gauge Mobile: Company settings, with other users’ email addresses blurred for privacy',
        caption: 'Mobile / Company settings',
        wide: false,
      },
      {
        src: '/images/grizzly-gauge/mobile-settings-menu.webp',
        width: 373,
        height: 664,
        alt: 'Grizzly Gauge Mobile: Settings navigation, with other users’ email addresses blurred for privacy',
        caption: 'Mobile / Settings navigation',
        wide: false,
      },
    ],
    galleryDescription:
      'Actual Grizzly Gauge screens from the internal tool at Den Defenders. Follow the project-based workflow from dashboard to project cart and security door inspection forms, across desktop and mobile. Select any image to view it at full size in a new tab.',
    mediaCredit:
      'Professional work at Den Defenders. Grizzly Gauge screenshots; settings images have been edited to blur company users’ email addresses for privacy.',
  },
  {
    id: '04',
    title: 'A better interview workflow.',
    name: 'Video Interview Platform',
    category: 'Software',
    context: 'Den Defenders',
    tags: ['Next.js', 'AWS S3', 'Automation'],
    image: '/images/video-interview/desktop-video-review.webp',
    imageAlt:
      'Video interview platform showing candidate selection, recorded video playback, and interview downloads.',
    imageWidth: 1622,
    imageHeight: 1274,
    className: 'video-interview',
    screenshots: [
      {
        src: '/images/video-interview/mobile-video-review.webp',
        width: 371,
        height: 663,
        alt: 'Mobile video review with recorded playback, candidate selection, and a Download All as ZIP action.',
        caption: 'Mobile / Recorded video review and downloads',
      },
      {
        src: '/images/video-interview/candidate-welcome.webp',
        width: 1869,
        height: 1270,
        alt: 'Candidate welcome screen with interview instructions, question count, time limits, and a Begin Interview button.',
        caption: 'Candidate experience / Welcome and preparation',
        wide: true,
      },
      {
        src: '/images/video-interview/candidate-recording-review.webp',
        width: 1867,
        height: 1271,
        alt: 'Candidate recording review with a video preview, retake and submit buttons, and question progress.',
        caption: 'Candidate experience / Review, retake, and submit',
        wide: true,
      },
      {
        src: '/images/video-interview/desktop-dashboard-light.webp',
        width: 1388,
        height: 1273,
        alt: 'Light-theme interview dashboard showing search, job filters, candidate cards, and interview statuses.',
        caption: 'Desktop / Interview management in light mode',
        wide: true,
      },
      {
        src: '/images/video-interview/desktop-dashboard-dark.webp',
        width: 1849,
        height: 1270,
        alt: 'Dark-theme interview dashboard with search, filters, and candidate interview cards.',
        caption: 'Desktop / Interview management in dark mode',
        wide: true,
      },
      {
        src: '/images/video-interview/create-interview.webp',
        width: 1428,
        height: 1272,
        alt: 'New interview form with candidate details, position selection, interview questions, and a link generation action.',
        caption: 'Desktop / Create an interview and generate a link',
        wide: true,
      },
      {
        src: '/images/video-interview/desktop-settings.webp',
        width: 1463,
        height: 1270,
        alt: 'Application settings for recording duration, upload limits, and email notifications.',
        caption: 'Desktop / Application and email configuration',
        wide: true,
      },
      {
        src: '/images/video-interview/tablet-dashboard.webp',
        width: 764,
        height: 1018,
        alt: 'Tablet interview dashboard with stacked candidate cards and search and filter controls.',
        caption: 'Tablet / Responsive interview dashboard',
        wide: true,
      },
      {
        src: '/images/video-interview/mobile-dashboard.webp',
        width: 374,
        height: 663,
        alt: 'Mobile interview dashboard with search, job filters, and a candidate card.',
        caption: 'Mobile / Interview dashboard',
      },
      {
        src: '/images/video-interview/mobile-navigation.webp',
        width: 368,
        height: 662,
        alt: 'Mobile navigation drawer with dashboard, settings, theme, and sign-out controls.',
        caption: 'Mobile / Navigation and theme controls',
      },
      {
        src: '/images/video-interview/mobile-settings.webp',
        width: 372,
        height: 667,
        alt: 'Mobile settings screen with stacked application configuration fields.',
        caption: 'Mobile / Application settings',
      },
    ],
    description:
      'A custom video interview application with automated storage, immediate playback, and candidate email workflows.',
    detail:
      'Designed and developed the Next.js application with AWS S3 integration. Automated candidate communications and interview management, eliminating reliance on third-party software and reducing company costs by approximately $3,500 per month.',
    outcome: 'Approximately $3,500 per month saved by replacing third-party software.',
    url: null,
  },
  {
    id: '05',
    title: 'From regex to the desktop.',
    name: 'Path Converter',
    category: 'Software',
    context: 'Personal project',
    tags: ['React', 'Regular expressions', 'Electron'],
    image: '/images/path-converter/desktop-dark.webp',
    imageAlt:
      'Path Converter in dark mode showing a Windows path converted to WSL notation and a searchable conversion history.',
    imageWidth: 1080,
    imageHeight: 1403,
    className: 'path-converter',
    description:
      'An offline utility for converting file and folder paths between Windows, Unix, and WSL notation, with copy controls and a searchable local history.',
    detail:
      'I originally built Path Converter about six years ago to learn regular expressions. I recently revisited it, refreshed the React interface, and packaged it with Electron as a desktop application. The same conversion logic powers the desktop app and browser version, with automatic path detection, light and dark themes, and saved conversions that can be searched and reordered.',
    buildDetails: [
      {
        title: 'Learning through a useful tool',
        description:
          'Regular expressions identify path formats and handle separator replacement and Windows-to-WSL drive notation. Conversion changes the path text without accessing or moving files.',
      },
      {
        title: 'From browser to desktop',
        description:
          'Electron loads the packaged interface locally without an HTTP server. The renderer is sandboxed with Node integration disabled, while conversion history and theme preferences stay on the device.',
      },
    ],
    screenshots: [
      {
        src: '/images/path-converter/desktop-light.webp',
        width: 1080,
        height: 1403,
        alt: 'Path Converter in light mode with path conversion controls and saved conversion history.',
        caption: 'Desktop / Light theme and conversion history',
        wide: true,
      },
      {
        src: '/images/path-converter/mobile-dark.webp',
        width: 390,
        height: 1240,
        alt: 'Mobile dark theme with a converted path, copy control, and saved conversions.',
        caption: 'Mobile / Responsive browser layout',
      },
    ],
    mediaCredit:
      'Personal project. Actual interface screenshots from the Path Converter repository.',
    outcome:
      'A regex learning exercise developed into a reusable offline tool, with Electron packaging for Windows, macOS, and Linux.',
    url: 'https://github.com/M-A-Justice/path-converter',
    urlLabel: 'View source on GitHub',
  },
  {
    id: '06',
    title: 'An eye that comes to life.',
    name: 'Barad-dûr / Eye of Sauron totem',
    category: 'Making',
    context: 'Personal project',
    tags: ['CAD', '3D printing', 'Electronics', 'Animatronics', 'Programming'],
    image: '/images/barad-dur-totem/finished-totem.webp',
    imageAlt: 'Finished Eye of Sauron totem illuminated while in use.',
    imageWidth: 1440,
    imageHeight: 1440,
    className: 'maker-totem',
    gallery: [
      {
        src: '/images/barad-dur-totem/cad-mechanical-overview.webp',
        width: 618,
        height: 783,
        alt: 'CAD model of the tower-inspired shell and eye mechanism.',
        caption: 'Design / Mechanical overview',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/cad-front-assembly.webp',
        width: 845,
        height: 921,
        alt: 'Front view of the modeled eye and tower assembly.',
        caption: 'Design / Front assembly',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/cad-eye-assembly.webp',
        width: 986,
        height: 637,
        alt: 'CAD close-up of the eye, pupil, and pivot supports.',
        caption: 'Design / Eye assembly and pivot supports',
        wide: true,
      },
      {
        src: '/images/barad-dur-totem/cad-full-totem-front.webp',
        width: 384,
        height: 1078,
        alt: 'CAD front view of the complete totem on its pole.',
        caption: 'Design / Full totem proportions',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/cad-full-totem-perspective.webp',
        width: 345,
        height: 1078,
        alt: 'Perspective CAD view of the tower and pole assembly.',
        caption: 'Design / Full assembly perspective',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/printed-eye-backplate.webp',
        width: 721,
        height: 1600,
        alt: 'Printed eye backplate with mounting features.',
        caption: 'Fabrication / Printed eye backplate',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/printed-eye-housing-side.webp',
        width: 721,
        height: 1600,
        alt: 'Side view of the printed eye housing.',
        caption: 'Fabrication / Eye housing side profile',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/printed-eye-housing-interior.webp',
        width: 721,
        height: 1600,
        alt: 'Interior of the printed eye housing and mounting points.',
        caption: 'Fabrication / Interior mounting features',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/electronics-prototype.webp',
        width: 1280,
        height: 1600,
        alt: 'Prototype controller and wiring connected on the workbench.',
        caption: 'Electronics / Controller and wiring prototype',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/led-wiring-bench.webp',
        width: 1600,
        height: 721,
        alt: 'LED strip connected to the control electronics on the bench.',
        caption: 'Electronics / LED wiring and bench testing',
        wide: true,
      },
      {
        src: '/images/barad-dur-totem/printing-eye-housing.webp',
        width: 721,
        height: 1600,
        alt: 'Eye housing being fabricated on a 3D printer.',
        caption: 'Fabrication / Printing the eye housing',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/eye-diffuser-fit-check.webp',
        width: 721,
        height: 1600,
        alt: 'Eye-shaped assembly during a diffuser fit check.',
        caption: 'Assembly / Diffuser fit check',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/eye-pupil-fit-check.webp',
        width: 721,
        height: 1600,
        alt: 'Eye assembly fitted with the dark pupil.',
        caption: 'Assembly / Pupil and eye fit check',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/illuminated-eye-bench.webp',
        width: 721,
        height: 1600,
        alt: 'Illuminated orange eye during a workbench test.',
        caption: 'Lighting / Illuminated eye test',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/printing-tower-body.webp',
        width: 721,
        height: 1600,
        alt: 'Tower body being printed on a 3D printer.',
        caption: 'Fabrication / Printing the tower body',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/tower-print-height-check.webp',
        width: 721,
        height: 1600,
        alt: 'Tower print with a tape measure alongside it.',
        caption: 'Fabrication / Checking print height',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/printed-tower-body.webp',
        width: 721,
        height: 1600,
        alt: 'Completed dark tower shell alongside a tape measure.',
        caption: 'Fabrication / Printed tower shell',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/assembled-tower.webp',
        width: 721,
        height: 1600,
        alt: 'Eye and tower sections assembled into the totem.',
        caption: 'Assembly / Eye and tower together',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/outdoor-test-cool-light.webp',
        width: 721,
        height: 1600,
        alt: 'Assembled totem mounted for an outdoor lighting test.',
        caption: 'Testing / Outdoor lighting and assembly',
        wide: false,
      },
      {
        src: '/images/barad-dur-totem/outdoor-test-fire-light.webp',
        width: 721,
        height: 1600,
        alt: 'Finished tower with the eye glowing orange during an outdoor test.',
        caption: 'Testing / Fire lighting outdoors',
        wide: false,
      },
    ],
    videos: [
      {
        src: '/videos/barad-dur-totem/eye-movement.mp4',
        poster: '/images/barad-dur-totem/eye-movement-poster.webp',
        width: 1280,
        height: 630,
        caption: 'Eye movement / Bench test',
      },
      {
        src: '/videos/barad-dur-totem/indoor-servo-test.mp4',
        poster: '/images/barad-dur-totem/indoor-servo-test-poster.webp',
        width: 720,
        height: 1280,
        caption: 'Servo motion / Assembled indoor test',
      },
      {
        src: '/videos/barad-dur-totem/led-lighting-test.mp4',
        poster: '/images/barad-dur-totem/led-lighting-test-poster.webp',
        width: 626,
        height: 1280,
        caption: 'Electronics / LED lighting test',
      },
      {
        src: '/videos/barad-dur-totem/fire-lighting-test.mp4',
        poster: '/images/barad-dur-totem/fire-lighting-test-poster.webp',
        width: 630,
        height: 1280,
        caption: 'Lighting / Fire animation',
      },
      {
        src: '/videos/barad-dur-totem/outdoor-assembly-test.mp4',
        poster: '/images/barad-dur-totem/outdoor-assembly-test-poster.webp',
        width: 720,
        height: 1280,
        caption: 'Full assembly / Outdoor movement test',
      },
      {
        src: '/videos/barad-dur-totem/outdoor-assembly-test-alt.mp4',
        poster: '/images/barad-dur-totem/outdoor-assembly-test-alt-poster.webp',
        width: 720,
        height: 1280,
        caption: 'Full assembly / Second outdoor test',
      },
    ],
    galleryDescription:
      'From CAD models and printed parts to electronics, assembly, and the finished totem. Select any image to view it at full size in a new tab.',
    mediaCredit:
      'Personal project. Original design models, build photos, and working demonstrations of my Barad-dûr-inspired totem.',
    description:
      'An animatronic Eye of Sauron totem inspired by Barad-dûr. I designed the parts, 3D-printed the structure, assembled the mechanics and electronics, and programmed the eye movement and lighting.',
    detail:
      'The build combines a printed tower shell and eye housing with servo-driven movement and animated LEDs. Two battery-powered ESP controllers communicate through ESP-NOW packets, letting the pole controls cycle through programmed lighting profiles and eye movements. I iterated through CAD models, fit checks, bench tests, and indoor and outdoor assembly tests before putting the finished totem to use.',
    buildDetails: [
      {
        title: 'Tower controller · ESP8266',
        description:
          'An ESP8266 at the top of the tower drives the LEDs and eye servos. A power bank supplies the tower electronics.',
      },
      {
        title: 'Pole controls · ESP32-C3',
        description:
          'An ESP32-C3 in the pole-mounted controls runs from an 18650 cell, keeping the controls independently powered.',
      },
      {
        title: 'Wireless link · ESP-NOW',
        description:
          'The two ESP devices use ESP-NOW to communicate and send control packets between the pole controls and the tower.',
      },
      {
        title: 'Mode-based control logic',
        description:
          'The brain tracks two main states: LED_MODE and SERVO_MODE. The selected mode lets me cycle through preprogrammed color profiles or eye-movement routines.',
      },
    ],
    outcome:
      'A complete working totem, from CAD and fabrication to programmed motion and lighting.',
    url: null,
  },
  {
    id: '07',
    title: 'A photograph, brought to light.',
    name: 'Kolohe / Lithophane lamp',
    category: 'Making',
    context: 'First commission',
    tags: ['3D modeling', 'Lithophane', '3D printing', 'Assembly'],
    image: '/images/kolohe-litho-lamp/assembled-lamp.webp',
    imageAlt: 'Completed lithophane lamp with a portrait panel and spiral-patterned shade.',
    imageWidth: 1107,
    imageHeight: 1600,
    className: 'lithophane-lamp',
    gallery: [
      {
        src: '/images/kolohe-litho-lamp/design-model.webp',
        width: 1200,
        height: 1600,
        alt: 'Digital model of the sculptural lamp shade with an integrated portrait panel.',
        caption: 'Design / Digital lamp model',
        wide: false,
      },
      {
        src: '/images/kolohe-litho-lamp/printed-shade-and-base.webp',
        width: 721,
        height: 1600,
        alt: 'Lamp shade being 3D-printed, with the separate base on the printer bed.',
        caption: 'Fabrication / Printing the shade and base',
        wide: false,
      },
      {
        src: '/images/kolohe-litho-lamp/lithophane-portrait-detail.webp',
        width: 1212,
        height: 1600,
        alt: 'The portrait panel within the spiraling printed lamp shade.',
        caption: 'Design / Lithophane portrait detail',
        wide: false,
      },
      {
        src: '/images/kolohe-litho-lamp/personalized-kolohe-detail.webp',
        width: 1280,
        height: 1600,
        alt: 'The name Kolohe integrated into the top of the printed shade.',
        caption: 'Personalization / Kolohe detail',
        wide: false,
      },
    ],
    galleryDescription:
      'My first commissioned project, from digital model and printed parts to the finished personalized lamp. Select an image to view it at full size in a new tab.',
    mediaCredit:
      'My first commissioned maker project. Original design and build images of the Kolohe lithophane lamp.',
    description:
      'My first commissioned maker project: a custom lithophane lamp that I designed and built. It combines a portrait panel with a sculptural, spiral-patterned shade and a personalized Kolohe detail.',
    detail:
      'I developed the lamp’s form, integrated the lithophane into the shade, 3D-printed the components, and assembled the finished piece. The gallery follows the digital model, fabrication, and personalized details.',
    outcome:
      'My first commission: a custom lamp taken from digital design to a finished physical object.',
    url: null,
  },
  {
    id: '08',
    title: 'Made in memory of Mocha.',
    name: 'Mocha / Lithophane lamp & plant holder',
    category: 'Making',
    context: 'First lithophane lamp',
    tags: ['Lithophane', '3D design', '3D printing', 'Lighting', 'Plant holder'],
    image: '/images/mocha-litho-lamp/completed-memorial-lamp.webp',
    imageAlt:
      'Completed Mocha lithophane lamp illuminated with photographs of Mocha and an upper section designed as a plant holder.',
    imageWidth: 1200,
    imageHeight: 1600,
    className: 'lithophane-lamp',
    gallery: [
      {
        src: '/images/mocha-litho-lamp/original-concept-sketch.webp',
        width: 721,
        height: 1600,
        alt: 'Original hand-drawn sketch showing the lamp body, lighting, and upper plant-holder section.',
        caption: 'Original concept / Hand-drawn sketch',
        wide: false,
      },
    ],
    galleryDescription:
      'Two moments from my first lithophane lamp: the original sketch and the completed gift. Select the image to view it at full size in a new tab.',
    mediaCredit:
      'Personal gift in memory of Mocha. Original concept sketch and a photograph of the finished lamp.',
    description:
      'My first lithophane lamp, designed as both a lamp and a plant holder. I made it for a dear friend after she lost Mocha, her best friend.',
    detail:
      'The project began with a hand-drawn sketch. The illuminated lithophane panels carry photographs of Mocha, while the upper section was designed to hold a plant. The two images show that first idea and the finished lamp.',
    outcome: 'A memorial gift with two purposes: a light and a place for a plant.',
    url: null,
  },
  {
    id: '09',
    title: 'A little moon, in memory of Luna.',
    name: 'Luna / Moon lithophane lamp',
    category: 'Making',
    context: 'Memorial gift',
    tags: [
      'Lithophane',
      '3D modeling',
      '3D printing',
      'ESP32-C3',
      'Capacitive touch',
      'Electronics engineering',
    ],
    image: '/images/luna-moon-litho-lamp/completed-moon-lamp.webp',
    imageAlt: 'Completed moon lamp resting on its star-shaped stand',
    imageWidth: 721,
    imageHeight: 1600,
    className: 'lithophane-lamp',
    description:
      'A moon-shaped lithophane lamp I created for a good friend after the unexpected loss of her beloved cat, Luna. A personal memorial, shaped by hand and brought to light with custom electronics.',
    detail:
      'I took the project from the original sketch through CAD, Blender moon renders, print preparation in Cura, fabrication, wiring, and assembly. The lamp was originally designed with battery power in mind, but I dropped that plan midway through development and switched to wall power. The early CAD models explored how large the lighting core could be. I later redesigned that support into the curved inner core used in the finished lamp, with LEDs attached. An initial light test came before LED programming; the first completed lighting test ran on wall power. Inside the moon is an ESP32-C3 that I programmed to drive the lighting, with a capacitive touch sensor for control.',
    buildDetails: [
      {
        title: 'Design & fabrication',
        description:
          'Early CAD tests explored the core size and support geometry. I redesigned these into the curved inner core that ultimately held the LEDs, then printed, finished, and assembled the lamp parts.',
      },
      {
        title: 'Lighting · ESP32-C3',
        description:
          'An ESP32-C3 runs the lighting code I programmed for the lamp. The build videos show color profiles and lighting animations.',
      },
      {
        title: 'Power design evolution',
        description:
          'Battery power was part of the original design. I scrapped that plan midway through development and moved to wall power for the completed lamp.',
      },
      {
        title: 'Capacitive touch',
        description:
          'A capacitive touch sensor provides a touch-based way to control the lighting.',
      },
    ],
    gallery: [
      {
        src: '/images/luna-moon-litho-lamp/original-concept-sketch.webp',
        width: 1200,
        height: 1600,
        alt: 'Original hand-drawn concept for the moon lamp and lighting core',
        caption: 'Original hand-drawn concept for the moon lamp and lighting core',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/touch-control-sketch.webp',
        width: 1200,
        height: 1600,
        alt: 'Hand-drawn control and sensor layout',
        caption: 'Hand-drawn control and sensor layout',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/moon-shell-cad.webp',
        width: 721,
        height: 1600,
        alt: 'Early CAD model testing how large the inner core could be inside the moon shell',
        caption: 'Early CAD / Testing core size',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/internal-layout-cad.webp',
        width: 1073,
        height: 985,
        alt: 'CAD view of the internal lamp layout',
        caption: 'CAD view of the internal lamp layout',
        wide: true,
      },
      {
        src: '/images/luna-moon-litho-lamp/led-core-cad.webp',
        width: 720,
        height: 870,
        alt: 'Early CAD test of the lighting core, before the curved-core redesign',
        caption: 'Early core design / CAD test',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/led-core-detail-cad.webp',
        width: 529,
        height: 846,
        alt: 'Detailed view of an early lighting-core CAD test, before the curved-core redesign',
        caption: 'Early core design / Support detail',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/led-core-assembly-cad.webp',
        width: 677,
        height: 883,
        alt: 'Assembly view of an early lighting-core CAD test, before the curved-core redesign',
        caption: 'Early core design / Assembly test',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/moon-surface-detail.webp',
        width: 1600,
        height: 1580,
        alt: 'Blender render showing the detailed lunar surface of the moon model',
        caption: 'Blender render / Lunar surface detail',
        wide: true,
      },
      {
        src: '/images/luna-moon-litho-lamp/printed-moon-shell.webp',
        width: 958,
        height: 774,
        alt: 'Blender render of the moon model before fabrication',
        caption: 'Blender render / Moon model',
        wide: true,
      },
      {
        src: '/images/luna-moon-litho-lamp/moon-render.webp',
        width: 1600,
        height: 1200,
        alt: 'Moon lamp model displayed in Cura slicer for print preparation',
        caption: 'Print preparation / Moon in Cura slicer',
        wide: true,
      },
      {
        src: '/images/luna-moon-litho-lamp/printed-moon-surface.webp',
        width: 1600,
        height: 721,
        alt: 'Close view of the printed lunar surface',
        caption: 'Close view of the printed lunar surface',
        wide: true,
      },
      {
        src: '/images/luna-moon-litho-lamp/warm-light-test.webp',
        width: 721,
        height: 1600,
        alt: 'Moon shell illuminated with warm light during a test before the LEDs were programmed',
        caption: 'Early light test / Before LED programming',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/star-shaped-stand.webp',
        width: 1200,
        height: 1600,
        alt: 'Freshly printed star-shaped base showing corners that needed heating and sanding to smooth',
        caption: 'Base finishing / Corners to heat and sand',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/printed-lighting-core.webp',
        width: 1200,
        height: 1600,
        alt: 'Redesigned curved lighting core after printing, before the LEDs were attached',
        caption: 'Redesigned core / Curved printed support',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/wired-lighting-core.webp',
        width: 1200,
        height: 1600,
        alt: 'Redesigned curved lighting core with LEDs attached during assembly',
        caption: 'Core assembly / LEDs on the curved support',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/controller-wiring.webp',
        width: 1200,
        height: 1600,
        alt: 'Controller and wiring inside the lamp base',
        caption: 'Controller and wiring inside the lamp base',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/electronics-bench-test.webp',
        width: 1600,
        height: 1200,
        alt: 'LED core and controller connected on the workbench',
        caption: 'LED core and controller connected on the workbench',
        wide: true,
      },
      {
        src: '/images/luna-moon-litho-lamp/pastel-light-test.webp',
        width: 721,
        height: 1600,
        alt: 'Moon lamp illuminated with pastel colors during the first completed test on wall power',
        caption: 'First completed test / Wall power',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/assembled-unlit-lamp.webp',
        width: 721,
        height: 1600,
        alt: 'Assembled moon lamp with the lighting off',
        caption: 'Assembled moon lamp with the lighting off',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/red-light-test.webp',
        width: 1200,
        height: 1600,
        alt: 'Moon lamp illuminated in red',
        caption: 'Moon lamp illuminated in red',
        wide: false,
      },
      {
        src: '/images/luna-moon-litho-lamp/blue-light-test.webp',
        width: 595,
        height: 704,
        alt: 'Completed moon lamp illuminated in blue',
        caption: 'Completed moon lamp illuminated in blue',
        wide: false,
      },
    ],
    galleryDescription:
      'Follow the development from sketches and early CAD tests through Blender renders, Cura print preparation, printed parts, the curved-core redesign, wiring, and completed lighting tests. The red and blue views of the finished lamp are paired at the end. Select any image to view it at full size in a new tab.',
    mediaCredit:
      'Personal memorial gift for a friend in memory of her cat Luna. Original sketches, design images, build photos, and demonstrations.',
    videos: [
      {
        src: '/videos/luna-moon-litho-lamp/lighting-core-bench-test.mp4',
        poster: '/images/luna-moon-litho-lamp/lighting-core-bench-test-poster.webp',
        caption: 'Electronics / Lighting core bench test',
        width: 960,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/chase-core-test.mp4',
        poster: '/images/luna-moon-litho-lamp/chase-core-test-poster.webp',
        caption: 'Lighting core / Chase test',
        width: 960,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/chase-animation.mp4',
        poster: '/images/luna-moon-litho-lamp/chase-animation-poster.webp',
        caption: 'Lighting / Chase animation',
        width: 1024,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/rainbow-core-test.mp4',
        poster: '/images/luna-moon-litho-lamp/rainbow-core-test-poster.webp',
        caption: 'Lighting core / Rainbow color test',
        width: 960,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/rainbow-animation.mp4',
        poster: '/images/luna-moon-litho-lamp/rainbow-animation-poster.webp',
        caption: 'Lighting / Rainbow animation',
        width: 1024,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/assembled-moon-lighting.mp4',
        poster: '/images/luna-moon-litho-lamp/assembled-moon-lighting-poster.webp',
        caption: 'Assembly / Illuminated moon shell',
        width: 960,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/pastel-moon-lighting.mp4',
        poster: '/images/luna-moon-litho-lamp/pastel-moon-lighting-poster.webp',
        caption: 'First completed test / Pastel lighting on wall power',
        width: 720,
        height: 1280,
      },
      {
        src: '/videos/luna-moon-litho-lamp/touch-control-demonstration.mp4',
        poster: '/images/luna-moon-litho-lamp/touch-control-demonstration-poster.webp',
        caption: 'Touch control / Completed moon lamp',
        width: 720,
        height: 1280,
      },
    ],
    videoDescription:
      'From exposed-core bench tests and lighting animations to assembled-lamp tests and finished touch control. These silent clips are arranged by development stage and play on demand.',
    outcome:
      'A personal memorial lamp combining a moon lithophane, programmed lighting, and capacitive touch control.',
    url: null,
  },
  {
    id: '10',
    name: 'Rosie / Lithophane lamp',
    title: 'A light in memory of Rosie.',
    category: 'Making',
    context: 'Memorial gift',
    tags: ['Lithophane', '3D modeling', '3D printing', 'Lighting'],
    image: '/images/rosie-litho-lamp/completed-memorial-lamp.webp',
    imageAlt:
      'Completed memorial lamp illuminated to reveal Rosie’s portrait within the patterned shade',
    imageWidth: 721,
    imageHeight: 1600,
    className: 'lithophane-lamp',
    description:
      'My most recent lithophane lamp, created for a friend after her senior dog Rosie crossed the rainbow bridge. An illuminated portrait and personalized Rosie detail make it a gift in her memory.',
    detail:
      'I developed the lamp’s sculptural shade around Rosie’s portrait, adjusting the lithophane to fit the lamp’s shape. The build included an early design render, an unsuccessful first print and lighting test, and further model revisions before the finished lamp. The gallery documents the portrait opening, inner-surface review, refined model, and completed lighting tests.',
    gallery: [
      {
        src: '/images/rosie-litho-lamp/early-design-render.webp',
        width: 1200,
        height: 1600,
        caption: 'Design / Early lamp render',
        alt: 'Early digital render of the sculptural lamp shade and base',
        wide: false,
      },
      {
        src: '/images/rosie-litho-lamp/first-print-lighting-test.webp',
        width: 1200,
        height: 1600,
        caption: 'Iteration / First print lighting test',
        alt: 'Lighting test of the unsuccessful first print, before the design was revised',
        wide: false,
      },
      {
        src: '/images/rosie-litho-lamp/portrait-panel-fit.webp',
        width: 1200,
        height: 1600,
        caption: 'Modeling / Preparing the portrait opening',
        alt: 'Digital lamp model showing the portrait panel before material was removed for its opening',
        wide: false,
      },
      {
        src: '/images/rosie-litho-lamp/inner-surface-review.webp',
        width: 1200,
        height: 1600,
        caption: 'Modeling / Inner surface review',
        alt: 'Inner non-manifold surface highlighted in the lamp model during development',
        wide: false,
      },
      {
        src: '/images/rosie-litho-lamp/refined-lamp-model.webp',
        width: 965,
        height: 1600,
        caption: 'Design / Refined lamp model',
        alt: 'Mostly completed digital lamp model with Rosie’s portrait integrated into the patterned shade',
        wide: false,
      },
      {
        src: '/images/rosie-litho-lamp/completed-lamp-rosie-detail.webp',
        width: 721,
        height: 1600,
        caption: 'Finished build / Rosie detail',
        alt: 'Illuminated lamp viewed from above, showing Rosie’s name on the top',
        wide: false,
      },
    ],
    galleryDescription:
      'From the early design and first-print lighting test through portrait fitting, model revisions, and the finished memorial lamp. Select an image to view it at full size in a new tab.',
    mediaCredit:
      'Personal memorial gift for a friend in memory of her senior dog Rosie. Original design images, build photos, and modeling demonstration.',
    videos: [
      {
        src: '/videos/rosie-litho-lamp/lithophane-shape-adjustment.mp4',
        poster: '/images/rosie-litho-lamp/lithophane-shape-adjustment-poster.webp',
        caption: 'Modeling / Adjusting the lithophane to match the lamp’s shape',
        width: 960,
        height: 1280,
      },
    ],
    videoDescription:
      'A look at fitting the lithophane to the lamp’s shape during development. This silent clip plays on demand.',
    outcome:
      'A finished personalized lamp honoring Rosie, from digital design and print iterations to an illuminated memorial.',
    url: null,
  },
];

import type { Project } from './types';
export const projects = [
  {
    category: 'ONE ASTC / ENTERPRISE ERP',
    title: 'One ASTC — Enterprise Resource Planning (ERP) Platform',
    intro:
      'One ASTC is a large-scale, bilingual, server-rendered ERP platform that centralizes operational and administrative processes. It provides separate experiences for internal employees and administrators and external vendors. Built with Nuxt 4, Vue 3, TypeScript, and Tailwind CSS.',
    points: [
      'Developed and maintained interfaces across HR, procurement, CRM and sales, inventory, fleet, finance, documents, tasks, notifications, audit logging, and access control.',
      'Built reusable components, composables, typed API services, forms, data tables, filters, modals, attachments, and audit timelines.',
      'Contributed to procurement workflows from catalogs and RFQs through vendor quotations, comparison and recommendation, purchase orders, payments, goods receipts, quality control, and inventory.',
      'Developed a separate vendor portal for onboarding, company profiles, compliance documents, RFQ responses, quotations, and purchase-order confirmation.',
      'Implemented permission-driven interfaces using frontend permissions and backend-provided permitted actions, with separate employee, administrator, and vendor authentication flows.',
      'Integrated REST APIs through typed service layers with centralized authentication, localization, request handling, and error management.',
      'Supported responsive English and Arabic experiences with LTR and RTL layouts, dashboards, charts, advanced filters, and paginated lists.',
      'Worked with Firebase Cloud Messaging, server-side rendering, runtime configuration, route middleware, session management, and Docker-based deployment.',
      'Organized feature-local functionality and reusable domain modules around components, services, types, composables, utilities, and translations.',
      'Portfolio screens use fictional demonstration records and edited imagery; they do not show live employee or business data.',
    ],
    tags: [
      'Nuxt 4',
      'Vue 3',
      'TypeScript',
      'Tailwind CSS',
      'SSR',
      'Arabic / English',
      'RBAC',
      'REST APIs',
    ],
    screenshots: [
      {
        src: '/assets/one-astc/home-en.webp',
        label: 'English workspace · demo data',
        alt: 'One ASTC english workspace interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/home-ar.webp',
        label: 'Arabic workspace · demo data',
        alt: 'One ASTC arabic workspace interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/login.webp',
        label: 'Sign-in · demo data',
        alt: 'One ASTC sign-in interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/working-board.webp',
        label: 'Working board · demo data',
        alt: 'One ASTC working board interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/crm-dashboard.webp',
        label: 'CRM dashboard · demo data',
        alt: 'One ASTC crm dashboard interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/tender-details.webp',
        label: 'Tender workflow · demo data',
        alt: 'One ASTC tender workflow interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/vehicles.webp',
        label: 'Fleet registry · demo data',
        alt: 'One ASTC fleet registry interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/employees.webp',
        label: 'Employee directory · demo data',
        alt: 'One ASTC employee directory interface with fictional demonstration data',
      },
      {
        src: '/assets/one-astc/employee-profile.webp',
        label: 'Employee profile · demo data',
        alt: 'One ASTC employee profile interface with fictional demonstration data',
      },
    ],
    className: 'project project-wide reveal',
    filter: 'enterprise',
    headline: 'Many moving parts. One clear experience.',
    summary:
      'A bilingual, permission-driven ERP connecting HR, procurement, CRM, inventory, fleet, finance, documents, tasks, and vendor operations.',
    stack: 'Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS',
    id: 'astc',
  },
  {
    category: 'SAMH / REAL ESTATE',
    title: 'A place for possibility.',
    intro:
      'I took over front-end ownership after Samh’s Phase 1 launch, working across the customer platform and a dedicated admin dashboard.',
    points: [
      'Resolved production issues in Nafath authentication, Moyasar payments, property submissions, and Fal license issuance.',
      'Refactored the platform into a modular architecture.',
      'Delivered map-based property search with dynamic filters, freehand drawing, and custom Saudi map visualizations.',
      'Built advertiser profiles, Firebase notifications, and an SEO-focused blog.',
      'Mentored developers, reviewed code, and delivered hospitality calendar features with Ministry of Tourism integration.',
    ],
    tags: ['Vue', 'Nuxt', 'Google Maps', 'Firebase', 'Nafath', 'Moyasar'],
    className: 'project reveal',
    filter: 'platforms',
    headline: 'A place for possibility.',
    summary:
      'Map-based discovery, identity, payments, and hospitality in one connected platform.',
    stack: 'Nuxt · Google Maps · Firebase',
    id: 'samh',
  },
  {
    category: 'CEZMA / E-COMMERCE · BUILT AT HMASERV',
    title: 'Commerce with character.',
    intro:
      'At Hmaserv, I built a new multi-role Egyptian e-commerce application using Vue.js and Pinia, then migrated it to Nuxt for performance and SEO.',
    points: [
      'Worked on a rich commerce experience with chat, real-time notifications, payments, and 2FA authentication.',
      'Built interfaces for multiple roles and an administration panel.',
      'Evolved the application from Vue to Nuxt to support performance and discoverability.',
    ],
    tags: ['Vue', 'Nuxt', 'Pinia', 'E-commerce', 'REST APIs'],
    url: 'https://cezma.com/',
    screenshots: [
      {
        src: '/assets/cezma/storefront.webp',
        label: 'Marketplace homepage',
        alt: 'Cezma marketplace homepage showing the Arabic header, advertising banner, and product categories',
      },
      {
        src: '/assets/cezma/categories.webp',
        label: 'Category navigation',
        alt: 'Cezma expanded category navigation with mobile phones, accessories, and related subcategories',
      },
      {
        src: '/assets/cezma/product-details.webp',
        label: 'Product details',
        alt: 'Cezma product details page with product images, price, specifications, and seller contact',
      },
      {
        src: '/assets/cezma/seller-dashboard.webp',
        label: 'Seller dashboard',
        alt: 'Cezma reseller dashboard with store, product, order, and analytics summaries',
      },
    ],
    className: 'project project-offset reveal',
    filter: 'platforms',
    headline: 'Commerce with more character.',
    summary:
      'Built at Hmaserv: a multi-role commerce application, developed with Vue and evolved to Nuxt.',
    stack: 'Vue · Nuxt · Pinia · Payments',
    id: 'cezma',
  },
  {
    category: 'ASTC / CORPORATE WEBSITE',
    title: 'Innovation, introduced.',
    intro:
      'I built ASTC’s corporate website and integrated it with the internal admin dashboard and CMS.',
    points: [
      'Delivered a bilingual Arabic / English website.',
      'Connected public-facing content with an internal CMS.',
      'Used a scalable, component-based Nuxt architecture for maintainability.',
    ],
    tags: ['Nuxt', 'CMS', 'Arabic / English', 'Responsive UI'],
    url: 'https://astc.com.sa',
    className: 'project reveal',
    filter: 'enterprise',
    headline: 'Innovation, introduced.',
    summary: 'A bilingual digital presence connected to an internal CMS.',
    stack: 'Nuxt · CMS · Arabic / English',
    id: 'corporate',
  },
  {
    category: 'YOULEARNT / E-LEARNING',
    title: 'Built for bright minds.',
    intro:
      'As a part-time front-end developer at YouLearnt, I developed a multilingual Nuxt learning platform focused on performance and engagement.',
    points: [
      'Built responsive, SEO-friendly interfaces with multi-language support.',
      'Improved platform stability, video streaming, and notifications.',
      'Managed Agile sprints and feature delivery with Trello.',
    ],
    tags: ['Nuxt', 'i18n', 'SEO', 'Video streaming'],
    url: 'https://youlearnt.com/en',
    screenshots: [
      {
        src: '/assets/youlearnt/homepage.webp',
        label: 'Learning platform homepage',
        alt: 'YouLearnt homepage with the learning introduction, subject search, and navigation',
      },
      {
        src: '/assets/youlearnt/tutor-search.webp',
        label: 'Tutor search and filters',
        alt: 'YouLearnt tutor search results with subject, language, country, availability, and hourly rate filters',
      },
      {
        src: '/assets/youlearnt/tutor-profile.webp',
        label: 'Tutor profile',
        alt: 'YouLearnt tutor profile with subjects, languages, profile tabs, reservation, and messaging actions',
      },
    ],
    className: 'project project-offset reveal',
    filter: 'platforms',
    headline: 'Built for bright minds.',
    summary:
      'A multilingual learning experience focused on performance, video, and engagement.',
    stack: 'Nuxt · i18n · SEO',
    id: 'youlearnt',
  },
  {
    category: 'MARKET BFF / STORE BUILDER',
    title: 'Tools for other creators.',
    intro:
      'At Hmaserv, I contributed to Market BFF, a dropshipping platform that allows users to build and customize their own websites.',
    points: [
      'Developed storefront creation and customization interfaces.',
      'Used Next.js and Redux Toolkit for application functionality and state.',
      'Worked on intuitive, reliable user experiences within a collaborative development team.',
    ],
    tags: ['Next.js', 'Redux Toolkit', 'Storefronts', 'Custom websites'],
    className: 'project project-wide project-final reveal',
    filter: 'platforms',
    headline: 'Tools for other creators.',
    summary:
      'A customizable storefront platform that helps people create their own websites.',
    stack: 'Next.js · Redux Toolkit · Tailwind CSS',
    id: 'market',
  },
] satisfies readonly Project[];

export const profile = {
  name: 'Abdalaleem Elsayed',
  fullName: 'Abdalaleem Elsayed Hassan',
  title: 'Full Stack .NET Developer',
  initials: 'AE',
  email: 'abdalaleemelsayedhassan@gmail.com',
  phone: '+201278963754',
  location: 'Egypt',
  github: 'https://github.com/AbdAlAleem-Hassan',
  linkedin: 'https://linkedin.com/in/abdalaleem-elsayed-38a387274',
  photo: '/assets/profile-cropped.jpeg',
  tagline: 'Building scalable, testable systems on the .NET stack.',
  bio: [
    "I'm a Full Stack .NET Developer with strong, hands-on knowledge of C#, .NET, ASP.NET Core, and T-SQL.",
    'I build projects that are scalable, maintainable, and testable across Clean, Onion, and 3-Tier architectures.',
    "When I'm not shipping features, I'm reading about system design, sharpening my CCNA networking fundamentals, or refactoring something that already works — just to make it work better.",
  ],
  mission:
    'My mission is to ship backend systems that stay easy to change — clean boundaries today save the whole team next quarter.',
};

export const stats = [
  { label: 'Architectures used', value: '3+' },
  { label: 'Shipped projects', value: '4' },
  { label: 'Core stack', value: '.NET' },
];

export const highlights = [
  {
    icon: 'layers',
    title: 'Clean Architecture',
    description: 'Onion, Clean and 3-Tier boundaries with CQRS where it earns its keep.',
  },
  {
    icon: 'zap',
    title: 'Performance-minded',
    description: 'Redis caching, async I/O, and query tuning to keep response times low under load.',
  },
  {
    icon: 'shield',
    title: 'Tested & Reliable',
    description: 'Result pattern for error handling, backed by unit and integration test coverage.',
  },
  {
    icon: 'workflow',
    title: 'CI/CD minded',
    description: 'Docker, CI pipelines, and standardized packaging for faster, safer releases.',
  },
];

export const skills = [
  {
    group: 'Front-End',
    items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery'],
  },
  {
    group: 'Back-End',
    items: [
      'C#', 'SQL', 'LINQ', 'Entity Framework Core', 'Dapper', 'ADO.NET',
      'ASP.NET Core MVC', 'Razor Pages', 'RESTful API', 'SignalR', 'WindowsForms',
    ],
  },
  {
    group: 'Architectures & Patterns',
    items: ['Clean Architecture', 'Onion Architecture', '3-Tier Architecture', 'SOLID Principles', 'Design Patterns', 'CQRS'],
  },
  {
    group: 'DevOps & Infrastructure',
    items: ['Docker', 'CI/CD'],
  },
  {
    group: 'Version Control',
    items: ['Git', 'GitHub'],
  },
  {
    group: 'Networking',
    items: ['CCNA'],
  },
  {
    group: 'Other',
    items: ['Data Structures & Algorithms', 'Problem Solving'],
  },
];

export const softSkills = [
  'Problem-Solving', 'Communication', 'Team Collaboration', 'Adaptability',
  'Initiative', 'Time Management', 'Attention to Detail', 'Analytical Thinking',
];

export const projects = [
  {
    id: 'mechanicshop',
    name: 'Vehicle Mechanics Workshop',
    subtitle: 'ASP.NET Core API & Blazor WASM UI',
    description:
      'A multi-role (Manager/Labor) automotive service management system spanning CRM, work order scheduling, and automated invoicing.',
    points: [
      'Built 3 core modules — CRM, work order scheduling, and automated invoicing — using Clean Architecture and CQRS with a Blazor WASM front end.',
      'Standardized error handling via the Result Pattern; safeguarded quality with unit and integration test coverage.',
      'Set up CI pipelines and standardized project packaging for faster, more reliable releases.',
    ],
    tags: ['ASP.NET Core', 'Blazor WASM', 'Clean Architecture', 'CQRS', 'SQL Server'],
    image: '/assets/project-mechanicshop.png',
    imageAlt: 'Work orders dashboard for the Vehicle Mechanics Workshop app',
    link: 'https://github.com/AbdAlAleem-Hassan/Mechanicshop',
    kind: 'screenshot',
  },
  {
    id: 'serena',
    name: 'Serena Healthcare Platform',
    subtitle: 'ASP.NET Core MVC · Integrated Healthcare Management',
    description:
      'A healthcare management platform connecting patients with medical institutions across appointment booking, doctor scheduling and provider search.',
    points: [
      'Architected the platform using 3-Tier Architecture across 3 modules — appointment booking, doctor scheduling, and location-based provider search.',
      'Decoupled the data layer with Unit of Work and Repository patterns; secured 3 access levels with ASP.NET Core Identity.',
      'Improved responsiveness by optimizing LINQ queries, async programming, and streamlining mapping with AutoMapper.',
    ],
    tags: ['ASP.NET Core MVC', 'EF Core', 'SQL Server', 'Identity', 'AutoMapper'],
    image: '/assets/project-serena.jpeg',
    imageAlt: 'Serena healthcare platform doctor profile and scheduling screen',
    link: 'https://github.com/AbdAlAleem-Hassan/DEPI.Serena',
    kind: 'screenshot',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Platform',
    subtitle: 'ASP.NET Core 8 MVC · Stripe Checkout',
    description:
      'A scalable e-commerce platform with Stripe checkout and a full admin dashboard for products, orders and inventory.',
    points: [
      'Architected using Clean Architecture, Generic Repository, and Unit of Work patterns; integrated Stripe API for checkout and payment.',
      'Built an admin dashboard covering product management, order tracking, and inventory visibility.',
      'Implemented authentication and RBAC with ASP.NET Core Identity, with strict client/server-side validation.',
    ],
    tags: ['ASP.NET Core 8 MVC', 'EF Core', 'SQL Server', 'Stripe API', '.NET Identity'],
    image: '/assets/project-shop.png',
    imageAlt: 'E-commerce storefront homepage with product grid',
    link: 'https://github.com/AbdAlAleem-Hassan/E-Commerce',
    kind: 'screenshot',
  },
  {
    id: 'talabat',
    name: 'Talabat-style Platform API',
    subtitle: 'ASP.NET Core 8 Web API · Onion Architecture',
    description:
      'A high-performance RESTful API for a food/product delivery platform with Redis-backed cart caching and Stripe payments.',
    points: [
      'Architected a RESTful API using Onion Architecture, decoupling business logic from infrastructure, with dynamic filtering, sorting and pagination.',
      'Introduced a Redis-based distributed caching layer for the shopping basket, cutting database round-trips under load.',
      'Integrated the Stripe API for the full payment lifecycle and documented all endpoints with Swagger.',
    ],
    tags: ['ASP.NET Core 8 Web API', 'Redis', 'SQL Server', 'Stripe', 'EF Core'],
    image: null,
    kind: 'api',
    link: 'https://github.com/AbdAlAleem-Hassan/StoreWebApi',
  },
];

export const experience = [
  {
    period: 'Jun 2025 — Dec 2025',
    role: 'Full Stack .NET Internship',
    org: 'Digital Egypt Pioneers Initiative (DEPI) · Hybrid',
    description:
      'Completed and achieved the core learning outcomes of the full-stack .NET program. Alongside the internship, worked as a freelance full stack developer — built and commercialized a custom web application, generating $300 in direct revenue while owning requirements gathering through delivery across the full project lifecycle.',
    tags: ['ASP.NET Core', 'C#', 'SQL Server', 'Freelance Delivery'],
  },
  {
    period: 'Jul 2023 — Aug 2023',
    role: 'AI Internship',
    org: 'We Telcome Egypt · Onsite',
    description:
      'Performed data cleaning, preprocessing, and exploratory analysis on the 891-record Titanic dataset using Python (Pandas, NumPy) to prepare features for modeling. Trained and evaluated 2 classification models (Logistic Regression, Random Forest) with Scikit-learn to predict passenger survival, applying feature engineering and train/test validation.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
  },
];

export const contactInfo = [
  { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'phone', label: 'Phone / WhatsApp', value: profile.phone, href: `https://wa.me/${profile.phone.replace('+', '')}` },
  { icon: 'github', label: 'GitHub', value: 'AbdAlAleem-Hassan', href: profile.github },
  { icon: 'linkedin', label: 'LinkedIn', value: 'abdalaleem-elsayed', href: profile.linkedin },
];

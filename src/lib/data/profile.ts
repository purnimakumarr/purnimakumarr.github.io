export const profile = {
  name: 'Purnima Kumar',
  role: 'Associate Software Engineer',
  company: 'Yamaha Motor Solutions India',
  location: 'New Delhi, India',
  email: 'purnimak2001@gmail.com',
  status: 'learning → building → shipping',
  lead: 'Engineering @Yamaha • MSc. + BSc. CS @Univ of Delhi • loves reading books',
  description:
    'Associate Software Engineer with 2 years of experience at Yamaha Motor Solutions. Full-stack loan and lease software with React, TypeScript, .NET and Node.js. MSc Computer Science, University of Delhi.',
};

export const about = [
  "Hi, I'm Purnima, a full-stack engineer based in Delhi, India. For the past two years, I've worked on loan and lease platforms, turning complex business workflows (including loan origination, credit assessment, compliance, & loan management) into reliable, maintainable software modules. I work across the stack with React, and Next.js., Node.js, C#/.NET, Java",

  "Outside work, I build to learn. My side projects started as a way to practice ideas in places where I could make all the decisions. My recent project Moviesync is the one I built for myself, a place to keep track of what I've watched and what's next.  I'm looking for roles where correctness matters and I can keep growing as an engineer. When I'm not coding, I'm usually reading a book",
];

export const github = {
  handle: 'purnimakumarr',
  url: 'https://github.com/purnimakumarr',
  since: 'Aug 2020',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/purnimakumarr' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/purnimakumarr/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/purnimakumarrr/' },
  { label: 'X', href: 'https://x.com/purnimakumarr' },
  { label: 'Instagram', href: 'https://www.instagram.com/purnimaarchive' },
];

export interface Role {
  title: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
  link?: { label: string; href: string };
}

export const roles: Role[] = [
  {
    title: 'Associate Software Engineer',
    org: 'Yamaha Motor Solutions India',
    location: 'Faridabad, Haryana',
    period: 'Jan 2025 — Present',
    bullets: [
      "As an Associate Software Engineer at Yamaha Motor Solutions India (YMSLI), I am part of the core Leasing Engineering team, contributing to Loan & Lease Management applications that demonstrate business workflows and technical capabilities to prospective clients across the Yamaha Financial Services ecosystem. Beyond writing code, I focus on engineering quality: building modular, maintainable, and production-ready systems. I'm also exploring AI-assisted software development to improve productivity and problem-solving, while continuing to strengthen my skills in system design, and full-stack development.",
    ],
  },
  {
    title: 'exploreCSR Research Fellow',
    org: 'Indian Institute of Technology, Roorkee',
    location: 'Remote',
    period: 'Jan 2024 — Jun 2024',
    bullets: [
      'Selected from a pool of 2,000+ undergraduate and postgraduate applicants across India for a research programme offered by IIT Roorkee. Under the mentorship of Dr. Bharti, Associate Professor at the University of Delhi, I explored transfer learning techniques for ADHD detection using medical data.',
    ],
    link: { label: 'View research poster', href: '/explorecsr-poster' },
  },
  {
    title: 'Software Developer',
    org: 'DeepThought Growth Management System',
    location: 'Remote',
    period: 'Dec 2022 — Sep 2023',
    bullets: [
      'Worked on multiple API integrations to support efficient CRUD operations across various modules. Built reusable UI components and converted design prototypes into responsive web pages using HTML and CSS. Collaborated cross-functionally with design and backend teams to define user and data flows, and supported documentation efforts for critical initiatives.',
    ],
  },
];

export interface JourneyItem {
  when: string;
  title: string;
  detail: string;
}

export const journey: JourneyItem[] = [
  {
    when: '2025',
    title: 'Yamaha',
    detail:
      'Completed the MSc with an 8.4 CGPA and joined Yamaha Motor Solutions India as an Associate Software Engineer.',
  },
  {
    when: '2024',
    title: 'Research at IIT Roorkee',
    detail:
      'exploreCSR Research Fellow. Transfer learning with ResNet, VGG, and AlexNet on slice-level 3D MRI scans, alongside the MSc.',
  },
  {
    when: '2023',
    title: "Master's at Delhi University",
    detail:
      'Started an MSc in Computer Science at the University of Delhi. The DeepThought role ran through September.',
  },
  {
    when: '2022',
    title: 'Graduation, then a product role',
    detail:
      'Graduated with a 9.2 CGPA. In December, joined DeepThought Growth Management System as a Software Developer.',
  },
  {
    when: '2020',
    title: 'First public code',
    detail:
      'Opened GitHub in August and started publishing HTML, CSS, and JavaScript.',
  },
  {
    when: '2019',
    title: "Bachelor's at Delhi University",
    detail:
      'Started BSc (Hons.) Computer Science at Atma Ram Sanatan Dharma College.',
  },
  {
    when: '2019',
    title: 'Outstanding performance in Class 12',
    detail:
      'Finished Class 12 (CBSE) at C.L. Bhalla Dayanand Model School with 92.4%, Major Ashwani Kumar Kanva Memorial Scholorship, & Academic Excellence Award',
  },
  {
    when: '2017',
    title: 'Certificate of Merit from CBSE',
    detail:
      'Secured a perfect 10 CGPA in Class 10. Earned the Certificate of Merit from CBSE.',
  },
];

export interface Project {
  name: string;
  tag: string;
  summary: string;
  stack: string[];
  live?: string;
  source: string;
  size: 'lg' | 'md' | 'sm';
  image?: string;
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    name: 'Earthly',
    tag: 'backend-heavy',
    size: 'sm',
    image: 'earthly',
    imageAlt: 'earthly expeditions',
    summary:
      "Earthly is a booking platform for small-group, low-impact expeditions across India. Travelers browse trips, view routes on a map, book a departure, pay through Razorpay and review the trips they've taken. Admins manage the catalogue from the same app.",
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    live: 'https://earthly-1ci3.onrender.com/',
    source: 'https://github.com/purnimakumarr/earthly',
  },
  {
    name: 'movieSync',
    tag: 'fullstack',
    size: 'lg',
    image: 'spin-the-wheel',
    imageAlt: 'movieSync movie discovery app',
    summary:
      'MovieSync is a movie and TV discovery app that lets users find titles, manage Favourites, Watch Later, and Watched lists, and explore insights into their viewing preferences. Its Spin the Wheel feature supports semantic mood-based search, allowing users to describe what they\'re in the mood for (e.g., "feel-good heist") and discover titles based on plot meaning rather than keywords. This is powered by embeddings generated using the open-source bge-small-en-v1.5 model. Smart Spin takes recommendations further by building a taste profile from saved lists, weighing genres, directors, and actors to suggest personalised picks with explainable reasoning (e.g., "Because you saved 2 films by Christopher Nolan").',
    stack: [
      'React',
      'TypeScript',
      'Express.js',
      'Redux Toolkit',
      'Auth0',
      'PostgreSQL',
      'TMDB API',
    ],
    live: 'https://moviesync-xi.vercel.app',
    source: 'https://github.com/purnimakumarr/moviesync',
  },
  {
    name: 'The RoseBud Manager',
    tag: 'frontend-heavy',
    size: 'md',
    image: 'rosebud-manager',
    imageAlt: 'roasebud manager dashboard',
    summary:
      "The RoseBud Manager is a hotel management app inspired by the Rosebud Motel from Schitt's Creek. It allows hotel staff to manage cabins, track bookings, handle guest check-ins and check-outs. It also includes a visual dashboard with sales, occupancy, and stay-duration insights to help monitor hotel performance at a glance.",
    stack: [
      'React',
      'React Query',
      'Supabase',
      'React Router',
      'Tanstack Query',
    ],
    live: 'https://rosebud-manager.vercel.app/',
    source: 'https://github.com/purnimakumarr/the-rosebud-manager',
  },
  {
    name: 'The RoseBud Stays',
    tag: 'fullstack',
    size: 'md',
    image: 'roasebud-stays',
    imageAlt: 'rosebud stays',
    summary:
      "The RoseBud Stays is a customer-facing cabin booking application inspired by the iconic Rosebud Motel from the American sitcom Schitt's Creek. Built with Next.js, React, Supabase, and NextAuth, the platform offers a seamless experience for discovering and booking luxury cabins. Users can explore properties, view detailed cabin information, check availability, and make reservations. Authenticated users can also manage their bookings, modify or cancel reservations, and update their profiles. Supabase powers data management for cabins, guests, and reservations, while NextAuth enables secure authentication through Google sign-in.",
    stack: ['Next.js', 'Supabase', 'Tailwind CSS', 'NextAuth'],
    live: 'https://the-rosebud-stays.vercel.app/',
    source: 'https://github.com/purnimakumarr/the-rosebud-stays',
  },
  {
    name: 'Tidbit',
    tag: 'frontend-heavy',
    size: 'sm',
    summary:
      'An interactive platform where users share daily facts, vote as interesting, mind-blowing, or false, and engage in community-driven fact-checking with a "disputed" label for conflicting votes.',
    image: 'tidbit',
    imageAlt: 'tidbit app',
    stack: ['JavaScript', 'React'],
    live: 'https://tidbit-community.vercel.app/',
    source: 'https://github.com/purnimakumarr/tidbit',
  },
  {
    name: 'Simon Game',
    tag: 'game',
    size: 'sm',
    image: 'simon-game',
    imageAlt: 'simon game',
    summary:
      'The classic memory game Simon where the sequences get longer, the pressure builds, and one wrong move ends it all. How far can your brain go?',
    stack: ['HTML', 'CSS', 'jQuery'],
    live: 'https://purnimakumarr.github.io/simon-game/',
    source: 'https://github.com/purnimakumarr/simon-game',
  },
  {
    name: 'Omnifood - Meal Subscription Service',
    tag: 'website',
    size: 'sm',
    image: 'omnifood',
    imageAlt: 'omnifood website',
    summary:
      'Omnifood is an AI-powered food subscription service that makes people healthy. I built this website while pursuing my HTML and CSS course from Udemy under the guidance of the course instructor.',
    stack: ['HTML', 'CSS', 'JS'],
    source:
      'https://github.com/purnimakumarr/html-css-course/tree/main/07-Omnifood',
    live: 'https://omnifood-purnima.netlify.app/',
  },
];

export const skillGroups = [
  {
    name: 'languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'C#'],
  },
  {
    name: 'frontend',
    items: ['React', 'Next.js', 'Redux Toolkit', 'HTML5', 'CSS3'],
  },
  {
    name: 'backend',
    items: ['Node.js', 'Express.js', 'REST APIs', '.NET'],
  },
  {
    name: 'databases, cloud & tools',
    items: [
      'MongoDB',
      'Microsoft SQL Server',
      'Playwright',
      'Microsoft Azure',
      'Cursor',
      'Claude Code',
    ],
  },
  {
    name: 'core cs',
    items: [
      'Data Structures & Algorithms',
      'DBMS',
      'Computer Networks',
      'Operating Systems',
    ],
  },
];

export const leetcode = {
  username: 'purnimakumarrr',
  url: 'https://leetcode.com/u/purnimakumarrr/',
};

export interface EducationItem {
  year: string;
  degree: string;
  school: string;
  score: string;
  detail?: string;
}

export const education: EducationItem[] = [
  {
    year: '2025',
    degree: 'MSc Computer Science',
    school: 'University of Delhi',
    score: '8.4/10',
    // detail: 'September 2023 – August 2025',
  },
  {
    year: '2022',
    degree: 'BSc (Hons.) Computer Science',
    school: 'Atma Ram Sanatan Dharma College',
    score: '9.2/10',
    // detail: '2019 – 2022 · University of Delhi',
  },
  {
    year: '2019',
    degree: 'Class 12 (CBSE)',
    school: 'C.L. Bhalla Dayanand Model School',
    score: '92.4%',
    // detail: 'Academic Excellence Award',
  },
];

export interface Credential {
  name: string;
  meta: string;
  href?: string;
}

export const certifications: Credential[] = [
  {
    name: 'Backend Development with Node.js, Express & MongoDB',
    meta: 'Udemy · July 2026',
    href: 'https://www.udemy.com/certificate/UC-4a585506-b5e1-4d59-916e-7cc974e3294c/',
  },
  {
    name: 'Frontend Engineering with React, Redux & Next.js',
    meta: 'Udemy · July 2026',
    href: 'https://www.udemy.com/certificate/UC-c85a2535-4cc7-4e7c-bf20-6f71266e1f4f/',
  },
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    meta: 'Microsoft · June 2025',
    href: 'https://learn.microsoft.com/en-us/users/purnimakumar-7881/credentials/8dcf15ed6acc6abe?ref=https%3A%2F%2Fwww.linkedin.com%2F',
  },
  {
    name: 'Build Responsive Real-World Websites with HTML and CSS',
    meta: 'Udemy · Sept 2021',
    href: 'https://www.udemy.com/certificate/UC-82cadf2c-4301-4177-b3b2-df246836c508/',
  },
];

export const awards = [
  {
    title: 'Go Girl Organization',
    detail: 'Volunteered teaching HTML and CSS to a cohort of 20 students.',
  },
  {
    title: 'Academic Excellence Award',
    detail: 'Outstanding performance in Class 12.',
  },
  {
    title: 'Major Ashwani Kumar Kanva Memorial Award',
    detail: 'Received scholarship',
  },
  {
    title: 'CBSE Certificate of Merit',
    detail: 'A perfect 10 CGPA in Class 10.',
  },
];

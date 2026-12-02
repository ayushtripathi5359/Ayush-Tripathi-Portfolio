/* Single source of truth for profile content — used by the main sections,
   recruiter mode and the terminal. */

const EMAIL = 'ayushtripathi5359@gmail.com'
const SEARCH_HOMES_INDIA = 'https://searchhomesindia.com/'

export const PROFILE = {
  name: 'Ayush Tripathi',
  title: 'Full Stack & Mobile Developer',
  location: 'Bengaluru, India',
  email: EMAIL,
  phone: '+91 7451888545',
  phoneHref: 'tel:+917451888545',
  mailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
  resume: '/Ayush-Tripathi-Resume.pdf',
  github: 'https://github.com/ayushtripathi5359',
  linkedin: 'https://www.linkedin.com/in/ayush-tripathi-74171b1b9/',
  leetcode: 'https://leetcode.com/u/ayushtripathi5359/',
  summary:
    'Full stack and mobile developer with 1+ year of production experience building web and mobile apps with React, Next.js, React Native, TypeScript and the MERN stack. I work on real estate CRM, property-management apps, AI voice-agent integrations, REST APIs, payment systems and performance optimization.',
  education: {
    degree: 'B.Tech, Computer Science and Engineering',
    school: 'Shri Ram Murti Smarak College of Engineering and Technology',
    period: '2021 – 2025',
  },
}

export const METRICS = [
  { value: '40%', label: 'less manual outreach, via AI voice agents' },
  { value: '30%', label: 'faster screen loads in React and React Native' },
  { value: '25%', label: 'faster API response times' },
  { value: '20%', label: 'lower payment processing latency' },
  { value: '20+', label: 'production issues resolved' },
  { value: '15+', label: 'REST APIs integrated in MyStayInn' },
]

export const SKILL_GROUPS = [
  { label: 'Languages', items: 'JavaScript (ES6+), TypeScript, C++, SQL, HTML5, CSS3' },
  { label: 'Frontend & Mobile', items: 'React.js, Next.js, React Native, Expo, Redux Toolkit, Redux-Saga, Tailwind CSS, NativeWind, Framer Motion, server-side rendering (SSR), responsive design' },
  { label: 'Backend & Data', items: 'Node.js, Express.js, FastAPI, REST APIs, WebSockets (Socket.io), JWT Authentication, MongoDB, Prisma ORM, Cashfree, PayU' },
  { label: 'Tools & DevOps', items: 'Git, GitHub, Docker, AWS (EC2), CI/CD pipelines, Postman, MongoDB Compass' },
  { label: 'Core CS', items: 'Data Structures and Algorithms (200+ LeetCode problems), Operating Systems, DBMS' },
]

export const JOBS = [
  {
    role: 'Full Stack Developer',
    company: 'MECNTEC',
    period: 'Aug 2026 – Present',
    links: [{ label: 'Search Homes India (property listings)', href: SEARCH_HOMES_INDIA }],
    points: [
      'Enhanced production real estate CRM modules with React, Node.js, Express and MongoDB, improving lead management, property tracking and client workflows.',
      'Integrated AI voice agents for lead qualification, appointment scheduling and automated follow-ups, reducing manual outreach by approximately 40%.',
      'Resolved 20+ production issues across UI, APIs and databases and improved API response times by 25%.',
    ],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Medro Hi-Tech Symbol',
    period: 'Nov 2025 – Jul 2026',
    links: [
      { label: 'MyStayInn Customer', href: 'https://play.google.com/store/apps/details?id=in.co.mystayinn.customer' },
      { label: 'MyStayInn Business', href: 'https://play.google.com/store/apps/details?id=in.co.mystayinn.business' },
      { label: 'ClusterX', href: 'https://clusterx.ai/' },
    ],
    points: [
      'Converted from trainee to full-time in Apr 2026 and shipped MyStayInn React Native property-management features with 15+ REST API integrations.',
      'Implemented Cashfree payment flows and webhooks, reducing payment processing latency by 20% through frontend and backend optimizations.',
      'Built Android and iOS interfaces with Redux-Saga and cut React and React Native screen load times by 30% using lazy loading, code splitting and memoization.',
    ],
  },
]

export const PROJECTS = [
  { num: '01', name: 'SIX',                tags: 'React · Next.js · Redux-Saga · REST APIs', accent: '#FF6B6B', desc: 'Built vehicle and property listing workflows for buyers, sellers and dealers using Redux-Saga', mockup: 'prism',   href: 'https://www.six.ind.in/' },
  { num: '02', name: 'MYSTAYINN',          tags: 'React Native · Cashfree',     accent: '#4ECDC4', desc: 'Property-management app with 15+ REST API integrations and Cashfree payments', mockup: 'flux',    href: 'https://play.google.com/store/apps/details?id=in.co.mystayinn.customer' },
  { num: '03', name: 'MYSTAYINN BUSINESS', tags: 'React Native · Redux-Saga',   accent: '#4ECDC4', desc: 'Property-management app for hosts and business owners', mockup: 'flux',    href: 'https://play.google.com/store/apps/details?id=in.co.mystayinn.business' },
  { num: '04', name: 'CLUSTERX',           tags: 'AI Agents · Automation',      accent: '#FF6B6B', desc: 'AI agents that automate sales, hiring and operations for businesses', mockup: 'flux',    href: 'https://clusterx.ai/' },
  { num: '05', name: 'SEARCH HOMES INDIA', tags: 'Real Estate · Property Listings', accent: '#FFD166', desc: 'Property listing website for buying, selling and renting homes, plots and commercial spaces across India', mockup: 'orbital', href: SEARCH_HOMES_INDIA },
  { num: '06', name: 'KARIGAR',            tags: 'React Native · Expo · TypeScript · FastAPI · PayU', accent: '#C77DFF', desc: 'In progress · diamond and jewellery commerce for Android, iOS and web, with server-verified PayU payments, a RAG AI concierge and live gold and diamond rates', mockup: 'gem' },
]

/* Tiny event bus — matches the window-event idiom used elsewhere */
export const emit = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }))

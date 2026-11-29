export interface PortraitCardItem {
  id: string;
  src: string;
  alt: string;
  location: string;
  caption: string;
  objectPosition?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'AI & Agents' | 'Full-Stack' | 'Open Source' | 'Freelance';
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  accent: string;
  badge?: string;
  year: string;
  architectureNote: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  isCurrent?: boolean;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  category: 'AI & Cloud' | 'Data & BI' | 'Security' | 'Full-Stack';
  credentialId?: string;
  skills: string[];
  highlight?: boolean;
}

export const PROFILE = {
  name: 'Sathwik Tumma',
  shortName: 'S.T',
  role: 'Software Engineer',
  headlineRole: 'Software Engineer & AI Automation Builder',
  company: 'Vishmuka',
  companyUrl: 'https://vishmuka.in/',
  openSourceProject: 'PortaD',
  openSourceUrl: 'https://portad.vishmuka.in',
  location: 'Vijayawada, Andhra Pradesh, India',
  email: 'tummasathwik@gmail.com',
  phone: '+91 9392440310',
  github: 'https://github.com/sathwiktumma18',
  linkedin: 'https://www.linkedin.com/in/sathwik-tumma-a7ba9727b/',
  instagram: 'https://www.instagram.com/sathwik.thalapathi?bqrl=OGozc2FnYWdiZzdh',
  graduation: 'B.Tech CSE · April 2026 Graduate (CGPA 7.5)',
  bio: `2026 Computer Science graduate and Software Engineer contributing to the open-source PortaD ecosystem at Vishmuka. Open to full-time fresher engineering roles, freelance builds, and OSS collaborations — crafting AI agent applications, WhatsApp & Telegram chatbots, smart automations, and scalable full-stack software.`,
  stats: [
    { label: 'Live Deployed Apps', value: '08+' },
    { label: 'Industry Internships', value: '05' },
    { label: 'Published Research', value: '01' },
    { label: 'Verified Credentials', value: '11' },
  ],
};

export const PORTRAIT_CARDS: PortraitCardItem[] = [
  {
    id: 'golden-hour',
    src: '/images/sathwik-golden.jpg',
    alt: 'Sathwik Tumma in the Himalayas during golden hour',
    location: 'Kedarnath · Golden Hour',
    caption: 'Software Engineer · Open to Full-Time & OSS',
    objectPosition: 'center 25%',
  },
  {
    id: 'remote-places',
    src: '/images/sathwik-remote.jpg',
    alt: 'Sathwik Tumma in mountain valley wearing tan pullover',
    location: 'Find Remote Places',
    caption: 'AI Agents, Chatbots & Automations',
    objectPosition: 'center 20%',
  },
  {
    id: 'himalaya-peaks',
    src: '/images/sathwik-peaks.jpg',
    alt: 'Sathwik Tumma in front of snow-capped Himalayan peaks',
    location: 'High Altitude · 2026',
    caption: 'Published AI Researcher & OSS Contributor',
    objectPosition: 'center 20%',
  },
  {
    id: 'alpine-sky',
    src: '/images/sathwik-sky.jpg',
    alt: 'Sathwik Tumma under deep blue alpine sky',
    location: 'Open Horizons',
    caption: 'Available for Full-Time, Freelance & OSS',
    objectPosition: 'center 18%',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'portad',
    number: '01',
    title: 'PortaD',
    subtitle: 'Open-Source Local-First SaaS Data Portability @ Vishmuka',
    category: 'Open Source',
    badge: 'Current OSS Work · Vishmuka',
    year: '2026',
    architectureNote: 'Local-First Core -> Schema Adapters -> Next.js Portability Dashboard',
    description:
      'Contributing as a Software Engineer at Vishmuka to build PortaD — an open-source, local-first platform and Next.js dashboard for moving data cleanly between SaaS workspaces with strict schema adapters.',
    highlights: [
      'Open-source core architecture & interactive Next.js dashboard',
      'Local-first data portability pipelines across SaaS adapters',
      'Production-deployed at portad.vishmuka.in',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Open Source', 'SaaS Adapters'],
    liveUrl: 'https://portad.vishmuka.in',
    githubUrl: 'https://github.com/sathwiktumma18/portad-dashboard',
    accent: '#E86F2C',
  },
  {
    id: 'agriwise',
    number: '02',
    title: 'AgriWise AI (AGENTI)',
    subtitle: 'Published Peer-Reviewed Multi-Agent Farm Advisory System',
    category: 'AI & Agents',
    badge: 'Published Research Paper',
    year: '2026',
    architectureNote: 'Voice / Text Query -> Multi-Agent LLM Router -> PDF Advisory Export',
    description:
      'Final-year flagship multi-agent AI application delivering real-time crop advisory, voice I/O in regional languages, and automated PDF diagnostics — published in the Journal of Computer and Electrical Sciences.',
    highlights: [
      'Published in Journal of Computer and Electrical Sciences',
      'Multi-agent AI orchestration with Web Speech API voice I/O',
      'Automated multilingual PDF advisory reports & Supabase backend',
    ],
    stack: ['React 18', 'TypeScript', 'FastAPI', 'Multi-Agent AI', 'Supabase'],
    liveUrl: 'https://agriwise-ai.vercel.app',
    githubUrl: 'https://github.com/sathwiktumma18/agriwise-ai',
    accent: '#7FA3B8',
  },
  {
    id: 'careerpilot',
    number: '03',
    title: 'CareerPilot AI',
    subtitle: 'Full-Stack AI Career Intelligence & Resume SaaS',
    category: 'Full-Stack',
    badge: 'TanStack Start + FastAPI',
    year: '2026',
    architectureNote: 'SSR Client (TanStack Start) -> JWT FastAPI -> PyMuPDF + SQLAlchemy',
    description:
      'End-to-end SaaS career platform featuring AI resume analysis, ATS scoring, mock interviews, job matching, recruiter messaging, and personalized learning roadmaps.',
    highlights: [
      'TanStack Start SSR frontend paired with FastAPI & SQLAlchemy',
      'JWT auth, Alembic migrations, PDF resume parsing via PyMuPDF',
      'Recruiter portal & live portfolio generator',
    ],
    stack: ['TanStack Start', 'FastAPI', 'Python', 'TypeScript', 'PostgreSQL/SQLite'],
    liveUrl: 'https://careerpilot-ai-1-fuyb.onrender.com',
    githubUrl: 'https://github.com/sathwiktumma18/careerpilot-ai',
    accent: '#D99B52',
  },
  {
    id: 'neural-insights',
    number: '04',
    title: 'Neural Insights',
    subtitle: 'Explainable AI Business Intelligence & Forecasting Suite',
    category: 'AI & Agents',
    year: '2025',
    architectureNote: 'Telemetry Ingestion -> Anomaly Engine -> 13 Interactive Recharts Views',
    description:
      'Multi-vertical analytics cockpit with ML anomaly detection, predictive forecasting charts, and explainable AI insight panels built across 13+ modular views.',
    highlights: [
      'Interactive forecasting & anomaly visualization with Recharts',
      '13+ modular analytics workflows with Supabase persistence',
      'High-craft responsive dark UI with Framer Motion',
    ],
    stack: ['React', 'TypeScript', 'Recharts', 'Supabase', 'Framer Motion'],
    liveUrl: 'https://neural-insights-two.vercel.app',
    githubUrl: 'https://github.com/sathwiktumma18/neural-insights',
    accent: '#82B3A6',
  },
  {
    id: 'e-farm',
    number: '05',
    title: 'E-Farm Marketplace',
    subtitle: 'Direct-to-Consumer Farm Commerce & Order Platform',
    category: 'Full-Stack',
    year: '2026',
    architectureNote: 'Regional Catalog -> Dynamic Product Routes -> Persistent Cart & Checkout',
    description:
      'Direct farmer-to-buyer e-commerce marketplace featuring dynamic product detail pages, persistent cart, COD/UPI checkout, and role-based farmer/admin dashboards.',
    highlights: [
      'Full browse -> product detail -> cart -> checkout pipeline',
      'Supabase Auth & role-gated farmer/admin dashboards',
      'Zero-middleman pricing & regional produce catalog',
    ],
    stack: ['React 18', 'TypeScript', 'Vite', 'Supabase', 'shadcn/ui'],
    liveUrl: 'https://e-farm-one.vercel.app',
    githubUrl: 'https://github.com/sathwiktumma18/e-farm',
    accent: '#7CA96E',
  },
  {
    id: 'emotion-music',
    number: '06',
    title: 'MoodTunes AI',
    subtitle: 'CNN Facial Emotion Recognition & Music Recommender',
    category: 'AI & Agents',
    year: '2025',
    architectureNote: 'Browser Camera -> OpenCV Haar Cascade -> 7-Class CNN -> Regional Track Engine',
    description:
      'Real-time computer vision system using a 7-class CNN model and OpenCV Haar cascades to detect facial emotion from browser camera input and recommend Telugu & multilingual tracks.',
    highlights: [
      '48×48 grayscale CNN trained across 7 facial emotion classes',
      'Headless OpenCV pipeline deployed for cloud browser capture',
      'Curated Telugu, Hindi, Tamil, Malayalam & English playlists',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV Headless', 'Streamlit'],
    liveUrl: 'https://emotion-music-recommendation-system.onrender.com',
    githubUrl: 'https://github.com/sathwiktumma18/emotion-music-recommendation-system',
    accent: '#D97B73',
  },
  {
    id: 'crypto-predictor',
    number: '07',
    title: 'Crypto Price Predictor',
    subtitle: 'LSTM Deep Learning Market Forecasting Dashboard',
    category: 'AI & Agents',
    year: '2025',
    architectureNote: 'Yahoo Finance Stream -> TensorFlow LSTM Model -> Multi-Coin INR Projection',
    description:
      'Flask & TensorFlow LSTM forecasting web application streaming live Yahoo Finance market data to project multi-asset INR cryptocurrency trends.',
    highlights: [
      'LSTM sequential time-series forecasting with TensorFlow',
      'Live Yahoo Finance ingestion & multi-coin comparison charts',
      'Production Gunicorn WSGI deployment on Render',
    ],
    stack: ['Python', 'Flask', 'TensorFlow', 'LSTM', 'Chart.js'],
    liveUrl: 'https://crypto-price-predictor-t6y1.onrender.com',
    githubUrl: 'https://github.com/sathwiktumma18/crypto-price-predictor',
    accent: '#E2A64B',
  },
  {
    id: 'freelance-suite',
    number: '08',
    title: 'Freelance Client Builds',
    subtitle: '32 Dental Care · V-Creations · EstateIQ · Custom Automations & Bots',
    category: 'Freelance',
    year: '2024–26',
    architectureNote: 'Client Discovery -> Custom UI / Bot Workflows -> Production Cloud Launch',
    description:
      'Production websites, WhatsApp/Telegram bot automations, and custom full-stack applications delivered directly for real clients — including dental clinic booking, creative album studio branding, real estate portals, and custom engineering builds.',
    highlights: [
      '32 Dental Care clinic web presence & appointment UX',
      'V-Creations portfolio for professional album designer',
      'EstateIQ (React + Node + PostgreSQL), Pizza Store & custom AI bots',
    ],
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'WhatsApp / Telegram Bots', 'Tailwind CSS'],
    githubUrl: 'https://github.com/sathwiktumma18/32DentalCare',
    accent: '#C9896B',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Engineer (Fresher)',
    company: 'Vishmuka',
    companyUrl: 'https://vishmuka.in/',
    period: 'Current',
    type: 'Full-Time · Open to New Opportunities',
    isCurrent: true,
    summary:
      'Engineering production software and contributing to PortaD, Vishmuka’s open-source local-first SaaS data portability platform.',
    bullets: [
      'Building features for PortaD core & Next.js dashboard (portad.vishmuka.in).',
      'Working across TypeScript, modern React architectures, and open-source workflows.',
    ],
  },
  {
    role: 'Agentic AI Long-Term Intern',
    company: 'Datavalley India Pvt. Ltd. (APSCHE)',
    period: 'Dec 2025 – Mar 2026',
    type: '6-Month Final Year Internship',
    summary:
      'Completed intensive final-year internship specializing in AI agent applications, multi-agent orchestration, and prompt engineering.',
    bullets: [
      'Designed autonomous multi-agent pipelines for real-world advisory systems.',
      'Certified by Datavalley & APSCHE (Credential ID: DV-1e5bb6bf).',
    ],
  },
  {
    role: 'AI Model Trainer',
    company: 'Outlier.ai',
    period: 'Current',
    type: 'Contract · AI Evaluation',
    summary:
      'Training and evaluating frontier AI models across English and Hindi voice and chat reasoning tasks.',
    bullets: [
      'Maintained 99%+ evaluation accuracy across multilingual RLHF & prompt benchmarks.',
      'Audited model reasoning, hallucination edge cases, and structured outputs.',
    ],
  },
  {
    role: 'AI Project Intern (5.0)',
    company: 'Infosys Springboard',
    period: 'Sep 2025 – Dec 2025',
    type: 'Internship',
    summary:
      'Built AI-powered text analysis pipelines with Python, REST APIs, feature engineering, and SDLC-aligned documentation.',
    bullets: [
      'Performed data preprocessing, model integration, and structured report generation.',
      'Collaborated in agile code reviews and system architecture sessions.',
    ],
  },
  {
    role: 'Freelance Software, Bot & Automation Developer',
    company: 'Independent · V-Creations, 32 Dental Care & Custom Systems',
    period: 'Ongoing',
    type: 'Freelance',
    summary:
      'Delivering custom websites, AI workflow automations, WhatsApp & Telegram chatbots, and full-stack software builds for clients and engineering students.',
    bullets: [
      'Shipped 32 Dental Care, V-Creations studio site, EstateIQ, and e-commerce builds.',
      'Designed automated WhatsApp & Telegram chatbots and webhook-driven AI workflows.',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'Supraja Technologies',
    period: 'May 2025 – Jul 2025',
    type: 'Internship',
    summary:
      'Conducted Web Application Vulnerability Assessment & Penetration Testing (VAPT) and security audits.',
    bullets: [
      'Identified OWASP vulnerabilities and documented remediation steps for web apps.',
      'Applied secure-by-design practices directly to Node.js and React backends.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'YHills Private Limited',
    period: 'May 2024 – Jul 2024',
    type: 'Internship',
    summary:
      'Built responsive analytics dashboards and full-stack web features in a collaborative agile team.',
    bullets: [
      'Developed React.js & JavaScript UI modules with Git version control workflows.',
      'Participated in QA testing, debugging, and cross-device optimization.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Andhra Loyola Institute of Engineering and Technology (ALIET), JNTU Kakinada',
    period: '2023 – Apr 2026 (Graduated)',
    score: 'CGPA: 7.5 / 10',
    highlight:
      'Published final-year Agentic AI research paper in Journal of Computer and Electrical Sciences.',
  },
  {
    degree: 'Diploma — Computer Engineering',
    institution: 'Sree Vahini Institute of Science and Technology, Tiruvuru',
    period: '2020 – 2023',
    score: '80%',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Nagarjuna High School, Andhra Pradesh',
    period: '2020',
    score: 'GPA: 9.8 / 10',
  },
];

export const SKILLS = [
  {
    group: 'AI, Chatbots & Automations',
    summary: 'AI agent applications, WhatsApp & Telegram chatbots, workflow automation, and ML models.',
    items: [
      'AI Agents & Applications',
      'AI Automations',
      'WhatsApp Chatbots',
      'Telegram Chatbots',
      'Prompt Engineering',
      'TensorFlow / Keras',
      'OpenCV',
    ],
  },
  {
    group: 'Languages',
    summary: 'Core typed & scripting foundations across web, bots, and ML runtimes.',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'Java', 'HTML5 / CSS3'],
  },
  {
    group: 'Frontend & 3D',
    summary: 'Interactive WebGL scenes, fluid motion choreography, and SSR apps.',
    items: ['React 18 / Next.js', 'Three.js / R3F', 'Framer Motion', 'Tailwind CSS', 'shadcn/ui', 'TanStack Start'],
  },
  {
    group: 'Backend & Data',
    summary: 'High-throughput Python/Node APIs, bot webhooks, migrations, and relational schemas.',
    items: ['FastAPI', 'Node.js / Express', 'Flask', 'Webhooks & REST APIs', 'PostgreSQL', 'Supabase', 'MySQL'],
  },
  {
    group: 'Cloud, Security & BI',
    summary: 'Production deployment pipelines, analytics dashboards, and AppSec VAPT.',
    items: ['Oracle Cloud (OCI)', 'AWS Architecture', 'Power BI', 'Vercel & Render', 'Docker', 'VAPT / AppSec'],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: 'Long-Term Internship on Agentic AI',
    issuer: 'Datavalley India Pvt. Ltd. × APSCHE',
    date: 'Mar 2026',
    credentialId: 'DV-1e5bb6bf',
    category: 'AI & Cloud',
    skills: ['Agentic AI', 'Multi-Agent Systems', 'LLMs'],
    highlight: true,
  },
  {
    title: 'AI Skills Passport',
    issuer: 'EY × Microsoft',
    date: '2026',
    category: 'AI & Cloud',
    skills: ['Applied AI', 'Technology & Strategy'],
    highlight: true,
  },
  {
    title: 'OCI 2023 AI Certified Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    date: '2024',
    category: 'AI & Cloud',
    skills: ['Cloud AI', 'OCI Services', 'ML Foundations'],
  },
  {
    title: 'Artificial Intelligence Internship 5.0',
    issuer: 'Infosys Springboard',
    date: 'Dec 2025',
    category: 'AI & Cloud',
    skills: ['Python ML', 'NLP', 'Feature Engineering'],
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Specialized Certification',
    date: '2025',
    category: 'AI & Cloud',
    skills: ['Prompt Design', 'Structured Outputs', 'LLM Evaluation'],
  },
  {
    title: 'AWS Solution Architecture Associate Simulation',
    issuer: 'AWS × Forage',
    date: '2025',
    category: 'AI & Cloud',
    skills: ['Cloud Architecture', 'Scalability', 'AWS'],
  },
  {
    title: 'Data Analytics',
    issuer: 'Cisco Networking Academy',
    date: '2025',
    category: 'Data & BI',
    skills: ['Data Analysis', 'Statistical Insights', 'Excel'],
  },
  {
    title: 'Data Analytics & Forensic Technology Simulation',
    issuer: 'Deloitte × Forage',
    date: '2025',
    category: 'Data & BI',
    skills: ['Forensic Data', 'Tableau / BI', 'Data Classification'],
  },
  {
    title: 'Power BI Data Visualization & Dashboards',
    issuer: 'Business Intelligence Certification',
    date: '2025',
    category: 'Data & BI',
    skills: ['Power BI', 'DAX', 'Executive Dashboards'],
  },
  {
    title: 'Cybersecurity & Web App VAPT',
    issuer: 'Supraja Technologies',
    date: 'Jul 2025',
    category: 'Security',
    skills: ['Penetration Testing', 'VAPT', 'Network Security'],
  },
  {
    title: 'Web Development (React.js & JavaScript)',
    issuer: 'YHills Private Limited',
    date: 'Jul 2024',
    category: 'Full-Stack',
    skills: ['React.js', 'JavaScript', 'Responsive UI'],
  },
];

const BASE_URL = import.meta.env.BASE_URL || '/';
export const withBase = (path) => `${BASE_URL}${String(path).replace(/^\/+/, '')}`;

export const THEMES = [
  {
    id: 'electric',
    name: 'Electric Obsidian',
    swatch: ['#2563FF', '#7C5CFF', '#22D3EE'],
    primary: '#2563FF',
    secondary: '#7C5CFF',
    tertiary: '#22D3EE',
  },
  {
    id: 'aurora',
    name: 'Cyber Aurora',
    swatch: ['#10B981', '#06B6D4', '#34D399'],
    primary: '#10B981',
    secondary: '#06B6D4',
    tertiary: '#34D399',
  },
  {
    id: 'nova',
    name: 'Prism Nova',
    swatch: ['#8B5CF6', '#EC4899', '#60A5FA'],
    primary: '#8B5CF6',
    secondary: '#EC4899',
    tertiary: '#60A5FA',
  },
  {
    id: 'solar',
    name: 'Solar Flare',
    swatch: ['#F59E0B', '#F97316', '#FDE047'],
    primary: '#F59E0B',
    secondary: '#F97316',
    tertiary: '#FDE047',
  },
];

export const PROFILE = {
  fullName: 'Atharav Prashant Gavhane',
  firstName: 'Atharav',
  lastName: 'Gavhane',
  initials: 'AG',
  role: 'AI & Data Science Engineer | Full-Stack Developer',
  location: 'Baramati, Maharashtra, India',
  email: 'atharvagavhane03@gmail.com',
  linkedin: 'https://www.linkedin.com/in/atharva-gavhane-5362a4299',
  github: 'https://github.com/AtharaGavhane',
  resumePath: withBase('assets/resume.pdf'),
  photoPath: withBase('assets/hero-cutout.png'),
  about:
    'B.E. graduate in Artificial Intelligence & Data Science and certified Full-Stack Developer. I build production-grade software, scalable REST APIs and responsive mobile-first web apps in Agile environments, using Java, Python, JavaScript, Spring Boot, Flask and React.js.',
  tagline:
    'Engineering intelligent biometric systems, high-concurrency backends, and cinematic full-stack web experiences.',
  floatingChips: [
    { label: 'FaceNet 84% Top-1', sub: 'Biometric AI' },
    { label: 'Socket.IO < 100ms', sub: 'Real-Time Engine' },
    { label: 'IEEE PUNECON', sub: 'Published Paper' },
    { label: 'LangGraph Agents', sub: 'Multi-Agent AI' },
  ],
  highlights: [
    {
      title: 'AI & Computer Vision',
      description:
        'Biometric search pipelines with MTCNN, EfficientNet/FaceNet embeddings, cosine similarity retrieval, and LangGraph workflows.',
      icon: 'brain',
    },
    {
      title: 'Full-Stack Engineering',
      description:
        'Scalable REST APIs, Spring Boot, Flask, React.js, Vite, WebSockets (Socket.IO), and MySQL.',
      icon: 'code',
    },
    {
      title: 'Concurrency & Systems',
      description:
        'Event-driven routing using MySQL pessimistic row locking, geospatial Haversine selection, and sub-100ms live state sync.',
      icon: 'zap',
    },
    {
      title: 'Research & IP',
      description:
        'Co-authored peer-reviewed IEEE PUNECON paper and registered a Government of India copyright for AI Lost & Found.',
      icon: 'award',
    },
  ],
  stats: [
    { value: 6, suffix: '', label: 'Featured Projects' },
    { value: 84, suffix: '%', label: 'Top-1 Retrieval Accuracy' },
    { value: 15, suffix: '%', label: 'Voice Pipeline Lift' },
    { value: 100, prefix: '<', suffix: 'ms', label: 'Socket.IO Sync Latency' },
  ],
};

export const FEATURED_PROJECTS = [
  {
    id: 'lost-and-found',
    index: '01',
    title: 'AI-Integrated Lost & Found System',
    period: 'Jul 2025 – Apr 2026',
    shortTitle: 'Lost & Found AI',
    description:
      'Biometric search platform to find missing persons in crowded public places. MTCNN + EfficientNet/FaceNet embeddings with cosine similarity, 84% Top-1 retrieval accuracy, Twilio SMS and Google Cloud alerts.',
    tech: ['Python', 'Flask', 'FaceNet', 'MTCNN', 'EfficientNet', 'CBIR', 'Supabase', 'Twilio', 'Render'],
    liveUrl: null,
    githubUrl: 'https://github.com/AtharaGavhane/AI-Integrated-Lost-and-Found',
    badges: ['IEEE Published Paper', 'Copyright Registered'],
    image: withBase('images/lost-found.jpg'),
    metric: '84% Top-1',
    accent: '#22D3EE',
  },
  {
    id: 'logix',
    index: '02',
    title: 'LogiX – Event-Driven Order Routing & Concurrency Engine',
    period: 'Jul 2026 – Present',
    shortTitle: 'LogiX Engine',
    description:
      'High-concurrency order routing with MySQL row locking to prevent overselling, Haversine-based nearest warehouse selection, and live updates over Socket.IO in under 100 ms.',
    tech: ['Java', 'Python (Flask)', 'React', 'MySQL', 'Socket.IO', 'JDBC'],
    liveUrl: null,
    githubUrl: 'https://github.com/AtharaGavhane/logix-engine',
    badges: [],
    image: withBase('images/logix.jpg'),
    metric: '<100ms Sync',
    accent: '#2563FF',
  },
  {
    id: 'enterprise-agent-grid',
    index: '03',
    title: 'Enterprise Multi-Agent Grid',
    period: 'May 2026 – Jun 2026',
    shortTitle: 'Multi-Agent Grid',
    description:
      'Multi-agent framework using state graphs to run parallel AI workflows, with isolated memory state and automated CI/CD on Render.',
    tech: ['Python', 'React', 'Flask', 'LangGraph', 'Git', 'Render'],
    liveUrl: 'https://enterprise-agent-frontend.vercel.app/',
    githubUrl: 'https://github.com/AtharaGavhane/enterprise-agent-grid',
    badges: ['Live on Vercel'],
    image: withBase('images/agent-grid.jpg'),
    metric: 'Parallel AI',
    accent: '#7C5CFF',
  },
  {
    id: 'aegisgrid',
    index: '04',
    title: 'AegisGrid – AI Emergency Command Center',
    period: 'Verified Repo & Live App',
    shortTitle: 'AegisGrid',
    description:
      'Full-stack emergency command center powered by a LangGraph multi-agent backend, FastAPI, RAG pipeline, FastMCP server, and surge prediction model with an interactive React + Leaflet map.',
    tech: ['Python', 'FastAPI', 'LangGraph', 'FastMCP', 'React', 'Leaflet', 'MySQL', 'Scikit-learn'],
    liveUrl: 'https://aegis-grid-nine.vercel.app',
    githubUrl: 'https://github.com/AtharaGavhane/AegisGrid',
    badges: ['Live on Vercel'],
    image: withBase('images/aegisgrid.jpg'),
    metric: 'Live Map UI',
    accent: '#22D3EE',
  },
  {
    id: 'khalo',
    index: '05',
    title: 'Khalo – Restaurant QR',
    period: 'Verified Repo & README',
    shortTitle: 'Khalo QR',
    description:
      'Real-time restaurant QR ordering platform with Marathi dish names, live Staff Floor Map, station-routed Kitchen Display System, QR Studio, AI Dish Guide, and Socket.IO multiplayer games.',
    tech: ['Node.js', 'MySQL', 'Socket.IO', 'GSAP', 'JWT', 'JavaScript'],
    liveUrl: 'https://khalo-restaurant-qr.onrender.com',
    githubUrl: 'https://github.com/AtharaGavhane/khalo-restaurant-qr',
    badges: ['Render Host'],
    image: withBase('images/khalo.jpg'),
    metric: 'KDS + Floor Map',
    accent: '#2563FF',
  },
  {
    id: 'gym-manager',
    index: '06',
    title: 'Gym Manager (English and Marathi)',
    period: 'Verified Live PWA',
    shortTitle: 'Gym Manager',
    description:
      'Bilingual English & Marathi installable PWA for gym management featuring Dashboard, Members, Payments, Messages, QR code utilities, Settings, and live sync status pills.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'PWA', 'i18n (EN/MR)', 'QR Code'],
    liveUrl: 'https://peaceful-kheer-1c6e8d.netlify.app',
    githubUrl: null,
    badges: ['Bilingual PWA'],
    image: withBase('images/gym-manager.jpg'),
    metric: 'EN / मराठी',
    accent: '#7C5CFF',
  },
];

export const MORE_PROJECTS = [
  {
    title: 'Store Rating App',
    language: 'JavaScript',
    langColor: '#F7DF1E',
    description:
      'Role-based store rating platform (Admin, User, Store Owner) using MySQL parameterized queries, SQL aggregations, composite keys, and request validation.',
    githubUrl: 'https://github.com/AtharaGavhane/store-rating-app',
  },
  {
    title: 'Pehla Kadam Job Feed',
    language: 'Python',
    langColor: '#3776AB',
    description:
      'Python data-cleaning pipeline that filters 325 fictional job listings into a curated fresher-only feed with pytest automated checks.',
    githubUrl: 'https://github.com/AtharaGavhane/pehla-kadam-job-feed',
  },
  {
    title: 'URL Shortener',
    language: 'Java',
    langColor: '#F89820',
    description:
      'Java repository for link shortening logic and backend URL mapping utilities.',
    githubUrl: 'https://github.com/AtharaGavhane/url-shortener',
  },
  {
    title: 'University Management System',
    language: 'Java',
    langColor: '#F89820',
    description:
      'Java full-stack academic management application repository for university workflows.',
    githubUrl: 'https://github.com/AtharaGavhane/University-Management-System',
  },
  {
    title: 'Employee System',
    language: 'Java',
    langColor: '#F89820',
    description:
      'Java employee management system repository for handling staff records and operations.',
    githubUrl: 'https://github.com/AtharaGavhane/Employesystem',
  },
  {
    title: 'Voice Calculator',
    language: 'HTML',
    langColor: '#E34F26',
    description:
      'Web-based advanced voice-enabled calculator interface built with HTML and browser technologies.',
    githubUrl: 'https://github.com/AtharaGavhane/Calculator',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Skills',
  },
  {
    id: 'languages',
    label: 'Languages',
    items: ['Java', 'Python', 'JavaScript (ES6+)', 'SQL (MySQL)', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    label: 'Backend & Web',
    items: ['Spring Boot', 'Flask', 'React.js', 'Vite', 'REST APIs', 'WebSockets (Socket.IO)', 'JDBC'],
  },
  {
    id: 'ai',
    label: 'AI & ML',
    items: ['LangGraph', 'LangChain', 'OpenAI API', 'Scikit-learn', 'OpenCV', 'MTCNN', 'FaceNet', 'Pandas'],
  },
  {
    id: 'data',
    label: 'Databases & Tools',
    items: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Render', 'Linux', 'Microservices'],
  },
  {
    id: 'core',
    label: 'Core',
    items: ['Agile (Scrum)', 'OOP', 'DSA', 'DBMS', 'Operating Systems'],
  },
];

export const RESEARCH_AND_COPYRIGHT = {
  paper: {
    badge: 'IEEE Published Paper',
    title: 'AI Integrated Lost and Found System with Facial Recognition: A Review',
    venue: 'IEEE, 2025 IEEE Pune Section International Conference (PUNECON)',
    role: 'Co-authored · 8th IEEE PUNECON',
    url: 'https://ieeexplore.ieee.org/document/11378635',
    image: withBase('assets/paper.png'),
    buttonLabel: 'Read on IEEE Xplore',
  },
  copyright: {
    badge: 'Copyright Registered',
    title: 'AI Integrated Lost and Found System using Facial Recognition',
    authority: 'Copyright Office, Government of India',
    certNumber: 'LD-20260190260',
    registeredDate: '29/06/2026',
    role: 'One of five co-authors',
    image: withBase('assets/copyright.png'),
    pdfUrl: withBase('assets/copyright_certificate_public.pdf'),
    buttonLabel: 'View Certificate',
    note: 'Public redacted copy (addresses and QR code hidden).',
  },
};

export const TIMELINE = [
  {
    type: 'experience',
    role: 'Technical Intern (AI, ML & Python Development)',
    org: 'InternPe (Remote)',
    period: 'Feb 2025 – Mar 2025',
    points: [
      'Designed a car price prediction model (multivariate regression) served through Flask REST APIs.',
      'Built a voice-enabled registration pipeline with Python and MySQL, improving registration accuracy by 15%.',
      'Used NumPy, Pandas and Matplotlib for data cleaning, feature engineering and EDA.',
    ],
  },
  {
    type: 'education',
    role: 'B.E. Artificial Intelligence & Data Science',
    org: 'V.P. Kamalnayan Bajaj Institute of Engineering & Technology (VPKBIET), Baramati',
    period: 'Completed 2026',
    badge: 'CGPA 7.46 / 10',
    points: [],
  },
  {
    type: 'education',
    role: 'Higher Secondary Certificate (HSC)',
    org: 'Shardabai Pawar Vidya Niketan, Baramati',
    period: '2019 – 2021',
    badge: '89.83%',
    points: [],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Capgemini Technical Certification',
    description: 'Full Stack Java Training, Capgemini Digital Academy.',
    icon: 'shield',
    tag: 'Certification',
    certificateImage: withBase('assets/capgemini.jpg'),
  },
  {
    title: '8th IEEE PUNECON Presenter',
    description: 'Presented a peer-reviewed research paper at the 8th IEEE PUNECON conference.',
    icon: 'book',
    tag: 'Publication',
    certificateImage: withBase('assets/punecon.jpg'),
  },
  {
    title: 'Innovation-2k25 National Competition',
    description: 'Selected participant, recognized for rapid ML prototyping and live demos.',
    icon: 'sparkles',
    tag: 'National Event',
    certificateImage: withBase('assets/innovation.jpg'),
  },
  {
    title: 'Kumbh Hackathon',
    description: 'Built an AI-driven MVP within 24 hours.',
    icon: 'rocket',
    tag: '24h Hackathon',
    certificateImage: withBase('assets/kumbh.jpg'),
  },
];

export const CODE_SNIPPETS = [
  'cosine_similarity(emb_a, emb_b) > 0.84',
  'SELECT * FROM inventory WHERE sku = ? FOR UPDATE',
  'graph = StateGraph(AgentState)',
  'socket.emit("order:routed", payload)',
  'haversine(user_lat, user_lon, wh_lat, wh_lon)',
  'MTCNN().detect_faces(frame)',
];

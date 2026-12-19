export type ChapterAlignment = 'left' | 'right' | 'center'
export type EditorialAccent = 'orange' | 'amber'
export type ChapterCardTheme = 'white-editorial' | 'orange-band'

export interface ChapterData {
  id: string
  index: number
  navLabel: string
  chapterLabel: string
  chapterNumber: string
  period: string
  title: string
  subtitle?: string
  body: string
  paragraphs?: string[]
  highlights: string[]
  accent: EditorialAccent
  cardTheme: ChapterCardTheme
  alignment: ChapterAlignment
  sculptureCaption: string
}

export interface ProjectData {
  id: string
  title: string
  metricBadge: string
  scaleBadge: string
  summary: string
  architecture: string
  stack: string[]
  githubUrl: string
  accent: EditorialAccent
  category: string
}

export interface SkillTool {
  name: string
  badge: string
  color: string
  textColor?: string
}

export interface SkillCategory {
  category: string
  accent: EditorialAccent
  items: SkillTool[]
}

export interface CertificationData {
  id: string
  title: string
  issuer: string
  year: string
  domain: 'AI & ML' | 'Quantitative & Strategy' | 'Analytics & BI'
}

export const PROFILE = {
  name: 'Soham Joshi',
  monogram: 'SJ',
  roleTag: 'BBA · AI & Data Engineering · MBA Computer Management',
  headline:
    'Soham Joshi — A Business Graduate Who Never Outgrew His Curiosity for Machines',
  subheadline:
    'Combining a BBA, hands-on AI and data engineering across 1.1M+ data points, and an MBA in Computer Management to turn complex data into strategic business decisions.',
  email: 'joshisoham71@gmail.com',
  githubUrl: 'https://github.com/SohamJoshi07',
  linkedinUrl: 'https://www.linkedin.com/in/soham-joshi-87b99227b/',
  location: 'India',
  heroMetrics: [
    { label: 'Data Points Modelled', value: '1.1M+' },
    { label: 'End-to-End ML Systems', value: '5 Shipped' },
    { label: 'Academic Track', value: 'BBA → MBA (IT)' },
  ],
  statusBadge: 'Open to Data Science, Data Analytics, GenAI & Business Analytics Roles',
  targetRolesLine:
    'Data Scientist • Data Analyst • GenAI Associate • Business Analyst • Product & Strategy Analyst • IT & Management Consultant',
  targetRoles: [
    'Data Scientist',
    'Data Analyst',
    'GenAI Associate',
    'Business Analyst',
    'Product & Strategy Analyst',
    'IT & Management Consultant',
  ],
} as const

export const CHAPTERS: ChapterData[] = [
  {
    id: 'hero',
    index: 0,
    navLabel: 'Intro',
    chapterLabel: 'Prologue',
    chapterNumber: '00',
    period: 'Portfolio Overview',
    title: PROFILE.headline,
    body: PROFILE.subheadline,
    highlights: ['1.1M+ Data Points', '5 End-to-End ML Systems', 'MBA Computer Management'],
    accent: 'orange',
    cardTheme: 'orange-band',
    alignment: 'left',
    sculptureCaption: 'Amber Frosted Glass Shards — Raw Curiosity',
  },
  {
    id: 'early-spark',
    index: 1,
    navLabel: '01 Spark',
    chapterLabel: 'Chapter 01',
    chapterNumber: '01',
    period: 'Childhood – 2022',
    title: 'The Early Spark',
    subtitle: 'Where It All Began: A Kid, a Home Computer, and Endless Curiosity',
    body: "Long before I ever heard words like 'algorithms' or 'machine learning,' my favorite place in the house was the chair in front of our home computer.",
    paragraphs: [
      "Long before I ever heard words like 'algorithms' or 'machine learning,' my favorite place in the house was the chair in front of our home computer. Introduced to computers at a very young age, I wasn't content just using software—I wanted to understand how it worked, why things broke, and how simple instructions could make a machine come alive.",
      'When the time came to choose an undergraduate path, life steered me toward business rather than a traditional engineering degree. On paper, it looked like my tech journey had hit a dead end. In reality, that curiosity never left me—it simply stayed quiet, waiting for the right problem to bring it back to life.',
    ],
    highlights: ['Early Home Computing', 'Self-Driven Curiosity', 'Problem-Solver Mindset'],
    accent: 'orange',
    cardTheme: 'white-editorial',
    alignment: 'right',
    sculptureCaption: 'Childhood Spark — Retro Monitor & Glowing Sparks',
  },
  {
    id: 'bba-foundation',
    index: 2,
    navLabel: '02 BBA',
    chapterLabel: 'Chapter 02',
    chapterNumber: '02',
    period: 'BBA • 2022 – May 2025',
    title: 'Business Foundation',
    subtitle: 'Learning How Businesses Breathe—While Quietly Coding After Hours',
    body: 'During my Bachelor of Business Administration at Indore Institute of Management & Research (graduating May 2025), I immersed myself in how real companies operate.',
    paragraphs: [
      "During my Bachelor of Business Administration at Indore Institute of Management & Research (graduating May 2025), I immersed myself in how real companies operate—how revenue is built, where financial risks hide, and how leaders make high-stakes decisions when the numbers aren't obvious.",
      "Yet in almost every finance and management case study, I found myself asking the same question: 'What is the data actually saying underneath?' After college hours, I began teaching myself Python on my own—writing small scripts, automating spreadsheets, and rediscovering that childhood thrill. That quiet habit changed everything: I realized the best business leaders don't just guess—they build the data engines behind every decision.",
    ],
    highlights: [
      'Indore Institute of Management & Research',
      'BBA General Management (May 2025)',
      'Late-Night Self-Taught Python',
    ],
    accent: 'amber',
    cardTheme: 'orange-band',
    alignment: 'right',
    sculptureCaption: 'BBA Foundation — Business Pillars & Python Ribbon',
  },
  {
    id: 'craft',
    index: 3,
    navLabel: '03 Craft',
    chapterLabel: 'Chapter 03',
    chapterNumber: '03',
    period: 'Jun – Oct 2025',
    title: 'Turning Curiosity into Craft',
    subtitle: 'Stepping Out of Comfort Zones and Into Real-World Data',
    body: 'Graduating with a BBA meant I had no CS degree to fall back on—only hunger and proof of work.',
    paragraphs: [
      'Graduating with a BBA meant I had no CS degree to fall back on—only hunger and proof of work. So the moment my final exams ended in May 2025, I went all-in: joining an intensive Data Analytics Bootcamp, completing a Deloitte consulting simulation, and earning a remote Data Analyst internship at AtliQ Technologies.',
      'Working with raw financial records, messy SQL tables, Power BI dashboards, and Python pipelines in a live team environment was the turning point. For the first time, my business instinct and my love for computers clicked together—turning raw, chaotic rows of numbers into clarity that decision-makers could actually act on.',
    ],
    highlights: [
      'Data Analytics Bootcamp',
      'Deloitte Virtual Simulation',
      'Data Analyst Intern @ AtliQ Technologies',
    ],
    accent: 'orange',
    cardTheme: 'white-editorial',
    alignment: 'right',
    sculptureCaption: 'Analytics Craft — Glass Desk, SQL Drums & KPI Bars',
  },
  {
    id: 'ai-awakening',
    index: 4,
    navLabel: '04 AI',
    chapterLabel: 'Chapter 04',
    chapterNumber: '04',
    period: 'Nov 2025 – Mid 2026',
    title: 'The AI Awakening',
    subtitle: 'Moving From Explaining the Past to Predicting What Comes Next',
    body: 'As Generative AI and machine learning transformed every industry around me, I felt that familiar childhood spark ignite all over again—this time with purpose.',
    paragraphs: [
      'As Generative AI and machine learning transformed every industry around me, I felt that familiar childhood spark ignite all over again—this time with purpose. Descriptive dashboards could explain what happened yesterday, but I wanted to understand and build systems capable of spotting hidden patterns and predicting tomorrow.',
      'I spent months immersing myself in machine learning, NLP, and graph networks—validating my learning through certifications (Udemy ML/DL, NIELIT AI) and quantitative simulations with JPMorgan Chase, Citi, and BCG X, while shipping five end-to-end projects across 1.1M+ data points. Every late night debugging models proved one thing: passion and discipline can bridge any degree gap.',
    ],
    highlights: [
      '1.1M+ Data Points Modelled',
      '5 End-to-End ML & GenAI Projects',
      'NIELIT, JPMorgan & BCG X Certified',
    ],
    accent: 'amber',
    cardTheme: 'orange-band',
    alignment: 'right',
    sculptureCaption: 'AI Awakening — Outstretched Hand & Pulsing 3D GNN',
  },
  {
    id: 'mba-convergence',
    index: 5,
    navLabel: '05 MBA',
    chapterLabel: 'Chapter 05',
    chapterNumber: '05',
    period: 'Present — MBA (Computer Management)',
    title: 'Bringing Both Worlds Together',
    subtitle: 'School of Computer Science & IT, Devi Ahilya Vishwavidyalaya (DAVV), Indore',
    body: 'Today, I am pursuing a 2-year MBA in Computer Management at the School of Computer Science & IT, DAVV, Indore—not as a detour, but as the deliberate synthesis of everything that brought me here.',
    paragraphs: [
      'Today, I am pursuing a 2-year MBA in Computer Management at the School of Computer Science & IT, DAVV, Indore—not as a detour, but as the deliberate synthesis of everything that brought me here. Designed specifically to blend management strategy with enterprise computer science, this program trains me to build technology-enabled managerial solutions rather than standing on only one side of the table.',
      'Across four structured semesters, my curriculum spans core computing and enterprise architecture—Operating Systems, Java, Relational & NoSQL Databases (SQL, PL/SQL, MongoDB), Software Engineering, IT Infrastructure, Cloud Computing (AWS, Docker, Kubernetes), and ERP systems—alongside Management Information Systems, Accounting & Financial Systems, and Business Analytics with Power BI, Tableau, and statistical inference.',
      "For a hiring team, that means I don't just build models in a notebook—I understand how enterprise databases, cloud infrastructure, ERP workflows, and commercial KPIs fit together to drive real organizational decisions from day one.",
    ],
    highlights: [
      'SCSIT, DAVV Indore • MBA (Computer Management)',
      'DBMS (SQL / PL-SQL / NoSQL) & Software Engineering',
      'ERP Systems, MIS & Cloud Computing (AWS / Kubernetes)',
      'Business Analytics (Power BI, Tableau & Statistical Inference)',
    ],
    accent: 'orange',
    cardTheme: 'white-editorial',
    alignment: 'right',
    sculptureCaption: 'MBA Convergence — Charcoal Blazer & Strategy–AI Bridge',
  },
  {
    id: 'showcase',
    index: 6,
    navLabel: 'Projects',
    chapterLabel: 'Chapter 06',
    chapterNumber: '06',
    period: 'Production Portfolio & Credentials',
    title: 'Featured Work, Technical Arsenal & Certifications',
    body: 'Five end-to-end machine learning, NLP, computer vision, and analytics engineering systems spanning 1.1M+ records—paired with production tooling and verified industry credentials.',
    highlights: ['5 End-to-End Systems', '11+ Core Technologies', '12 Certifications (2024–2026)'],
    accent: 'amber',
    cardTheme: 'white-editorial',
    alignment: 'center',
    sculptureCaption: 'Expanded Warm Architectural Halo — Deployed Systems',
  },
]

export const PROJECTS: ProjectData[] = [
  {
    id: 'fraud-gnn',
    title: 'GNN Financial Crime Detection',
    metricBadge: '0.934 AUC-PR',
    scaleBadge: '590K Transactions',
    category: 'Graph Deep Learning',
    summary:
      'Graph Neural Network system detecting fraud rings across 590K IEEE-CIS transactions by modeling shared identity attributes as graph edges.',
    architecture:
      'Benchmarks GCN, GraphSAGE, and GAT architectures (achieving 0.934 AUC-PR), paired with GNNExplainer subgraph interpretability and a live Streamlit risk-scoring dashboard.',
    stack: ['PyTorch', 'PyTorch Geometric', 'GCN / GraphSAGE / GAT', 'GNNExplainer', 'Streamlit'],
    githubUrl: 'https://github.com/SohamJoshi07/gnn-fraud-detection',
    accent: 'orange',
  },
  {
    id: 'review-nlp',
    title: 'Amazon Review Mining — End-to-End NLP Pipeline',
    metricBadge: '0.81 AUC-PR · +12pp F1',
    scaleBadge: '568,454 Reviews',
    category: 'Applied NLP & Classification',
    summary:
      'Multi-stage NLP pipeline across 568,454 Amazon reviews covering weak-supervision fake review detection, 5-class star rating prediction, and complaint topic mining.',
    architecture:
      'LightGBM + SHAP fake-review detector (0.81 AUC-PR), fine-tuned DistilBERT (+12pp Weighted F1 over TF-IDF + LR), and gensim LDA topic extraction (0.58 coherence) with an interactive dashboard.',
    stack: ['DistilBERT', 'LightGBM', 'SHAP', 'Optuna', 'gensim LDA', 'Streamlit'],
    githubUrl: 'https://github.com/SohamJoshi07/amazon-review-mining',
    accent: 'amber',
  },
  {
    id: 'music-warehouse',
    title: 'YouTube Music Data Warehouse — ELT & Financial Modelling',
    metricBadge: '8 dbt-core Models',
    scaleBadge: '2,182 Events · 12Q SEC',
    category: 'Analytics Engineering',
    summary:
      'End-to-end analytical data warehouse transforming raw Google Takeout JSON into a Kimball star schema with behavioural and artist-royalty intelligence.',
    architecture:
      'Ingests 2,182 watch events into DuckDB via 8 dbt-core models and 20 automated data-quality tests, integrating 12 quarters of Alphabet SEC earnings (2022–2024) to estimate per-stream artist royalties and render live dashboards.',
    stack: ['DuckDB', 'dbt-core', 'SQL', 'Kimball Star Schema', 'Python', 'SEC Financial Modelling'],
    githubUrl: 'https://github.com/SohamJoshi07/-ytmusic-data-warehouse',
    accent: 'orange',
  },
  {
    id: 'sterile-gesture',
    title: 'GestureX Medical Edition',
    metricBadge: '10 Clinical Gestures',
    scaleBadge: '2s Sterility Lock',
    category: 'Computer Vision & Clinical AI',
    summary:
      'Sterile, no-touch hand-gesture interface letting doctors, surgeons, and radiologists control clinical CT scan viewers and vitals dashboards without touching a mouse or keyboard.',
    architecture:
      'Real-time MediaPipe hand tracking paired with a custom PyTorch neural network, 10 mapped clinical gestures, timestamped audit logging, and a 2-second fist-hold Sterility Lock.',
    stack: ['PyTorch', 'MediaPipe', 'OpenCV', 'Computer Vision', 'Python'],
    githubUrl: 'https://github.com/SohamJoshi07/GestureX-Medical-Edition',
    accent: 'amber',
  },
  {
    id: 'cnn-image-classifier',
    title: 'CNN Image Classification Model',
    metricBadge: 'CNN vs ANN · Perceptron',
    scaleBadge: 'MNIST 10-Class',
    category: 'Deep Learning & Computer Vision',
    summary:
      'Foundational computer vision benchmark classifying handwritten digits (0–9) on the MNIST dataset across Perceptron, Artificial Neural Network (ANN), and Convolutional Neural Network (CNN) architectures.',
    architecture:
      'Implemented and evaluated Perceptron, multi-layer ANN, and spatial CNN models in TensorFlow/Keras, demonstrating how convolutional feature extraction achieves the highest classification accuracy over traditional baselines.',
    stack: ['Python', 'TensorFlow', 'Keras', 'Scikit-Learn', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/SohamJoshi07/CNN-Image-Classification-Model',
    accent: 'orange',
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Languages & Core Tools',
    accent: 'orange',
    items: [
      { name: 'Python', badge: 'Py', color: '#3776AB', textColor: '#FFFFFF' },
      { name: 'SQL', badge: 'SQL', color: '#336791', textColor: '#FFFFFF' },
      { name: 'Java', badge: 'Jv', color: '#E76F00', textColor: '#FFFFFF' },
      { name: 'HTML5', badge: 'H5', color: '#E34F26', textColor: '#FFFFFF' },
      { name: 'CSS', badge: 'CS', color: '#1572B6', textColor: '#FFFFFF' },
      { name: 'JavaScript', badge: 'JS', color: '#F7DF1E', textColor: '#1C1917' },
      { name: 'Linux', badge: 'Lx', color: '#1C1917', textColor: '#FFFFFF' },
      { name: 'Git', badge: 'Gt', color: '#F05032', textColor: '#FFFFFF' },
      { name: 'GitHub', badge: 'GH', color: '#24292E', textColor: '#FFFFFF' },
      { name: 'Jupyter', badge: 'Jp', color: '#F37626', textColor: '#FFFFFF' },
      { name: 'Colab', badge: 'Co', color: '#F9AB00', textColor: '#1C1917' },
    ],
  },
  {
    category: 'Data & ML Libraries',
    accent: 'amber',
    items: [
      { name: 'Pandas', badge: 'Pd', color: '#150458', textColor: '#FFFFFF' },
      { name: 'NumPy', badge: 'Np', color: '#013243', textColor: '#FFFFFF' },
      { name: 'Scikit-Learn', badge: 'SK', color: '#F7931E', textColor: '#1C1917' },
      { name: 'LightGBM', badge: 'LG', color: '#0D9488', textColor: '#FFFFFF' },
      { name: 'XGBoost', badge: 'XG', color: '#EA580C', textColor: '#FFFFFF' },
    ],
  },
  {
    category: 'Deep Learning & NLP',
    accent: 'orange',
    items: [
      { name: 'PyTorch', badge: 'PT', color: '#EE4C2C', textColor: '#FFFFFF' },
      { name: 'TensorFlow', badge: 'TF', color: '#FF6F00', textColor: '#FFFFFF' },
      { name: 'Keras', badge: 'Kr', color: '#D00000', textColor: '#FFFFFF' },
      { name: 'HuggingFace', badge: 'HF', color: '#FFD21E', textColor: '#1C1917' },
    ],
  },
  {
    category: 'Data Visualization',
    accent: 'amber',
    items: [
      { name: 'Matplotlib', badge: 'Mp', color: '#11557C', textColor: '#FFFFFF' },
      { name: 'Seaborn', badge: 'Sb', color: '#4C72B0', textColor: '#FFFFFF' },
      { name: 'Plotly', badge: 'Pl', color: '#3F4F75', textColor: '#FFFFFF' },
      { name: 'Power BI', badge: 'BI', color: '#F2C811', textColor: '#1C1917' },
    ],
  },
  {
    category: 'MLOps & Data Engineering',
    accent: 'orange',
    items: [
      { name: 'Streamlit', badge: 'St', color: '#FF4B4B', textColor: '#FFFFFF' },
      { name: 'dbt', badge: 'dbt', color: '#FF694B', textColor: '#FFFFFF' },
      { name: 'DuckDB', badge: 'Dk', color: '#FFF000', textColor: '#1C1917' },
    ],
  },
]

export const CERTIFICATIONS: CertificationData[] = [
  {
    id: 'cert-1',
    title: 'Data Analytics Bootcamp (SQL, Power BI, Python & Excel)',
    issuer: 'Codebasics / Industry Bootcamp',
    year: '2025',
    domain: 'Analytics & BI',
  },
  {
    id: 'cert-2',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    year: '2025',
    domain: 'Analytics & BI',
  },
  {
    id: 'cert-3',
    title: 'Data Analyst Remote Internship',
    issuer: 'AtliQ Technologies',
    year: '2025',
    domain: 'Analytics & BI',
  },
  {
    id: 'cert-4',
    title: 'Quantitative Research Virtual Experience',
    issuer: 'JPMorgan Chase',
    year: '2026',
    domain: 'Quantitative & Strategy',
  },
  {
    id: 'cert-5',
    title: 'Markets Quantitative Analysis Simulation',
    issuer: 'Citi',
    year: '2026',
    domain: 'Quantitative & Strategy',
  },
  {
    id: 'cert-6',
    title: 'Data Science & GenAI Consulting Simulation',
    issuer: 'BCG X',
    year: '2026',
    domain: 'Quantitative & Strategy',
  },
  {
    id: 'cert-7',
    title: 'Artificial Intelligence & Machine Learning Certification',
    issuer: 'NIELIT',
    year: '2026',
    domain: 'AI & ML',
  },
  {
    id: 'cert-8',
    title: 'Complete Machine Learning & Deep Learning Bootcamp',
    issuer: 'Udemy',
    year: '2025',
    domain: 'AI & ML',
  },
  {
    id: 'cert-9',
    title: 'PyTorch & Graph Neural Networks Specialization',
    issuer: 'Udemy / Applied ML',
    year: '2026',
    domain: 'AI & ML',
  },
  {
    id: 'cert-10',
    title: 'NLP & Transformer Fine-Tuning (DistilBERT)',
    issuer: 'Udemy / HuggingFace',
    year: '2026',
    domain: 'AI & ML',
  },
  {
    id: 'cert-11',
    title: 'SQL & Modern Analytics Engineering (DuckDB & dbt)',
    issuer: 'Online Technical Track',
    year: '2025',
    domain: 'Analytics & BI',
  },
  {
    id: 'cert-12',
    title: 'Python for Financial & Business Data Analysis',
    issuer: 'Udemy',
    year: '2024',
    domain: 'Quantitative & Strategy',
  },
]

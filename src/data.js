// All site content lives here. Edit this file to update the portfolio.
// Source of truth: resume (resume_now.pdf).

export const profile = {
  name: 'Riteesh T M',
  tagline: 'Computer Science Undergraduate · Amrita & IIT Madras',
  location: 'Chennai, Tamil Nadu, India',
  photo: '/photo.jpg',
  email: 'riteesh.meganathan@gmail.com',
  github: 'https://github.com/RiteeshTM',
  linkedin: 'https://linkedin.com/in/riteeshtm07',
}

// Newest first. `html` allows inline links / bold.
export const news = [
  { date: 'Oct.2026', html: 'Completed the <strong>Diploma in Programming</strong> from the IIT Madras BS in Data Science Programme.' },
  { date: 'Sep.2026', html: 'Our team made it to the <strong>Top 1,000</strong> among 8,000+ teams in the <strong>Amazon ML Challenge 2026</strong> (Rank 735, score 0.9835).' },
  { date: 'Aug.2026', html: 'Started building <a href="https://github.com/RiteeshTM/SentraGrade" target="_blank" rel="noopener">SentraGrade</a>, an explainable out-of-distribution detection pipeline for automated produce grading.' },
  { date: 'Aug.2026', html: 'Released <a href="https://github.com/RiteeshTM/canary" target="_blank" rel="noopener">Canary</a>, an AST-based CLI that catches API breaking changes in JS/TS codebases.' },
  { date: 'Feb.2026', html: 'Won <strong>1st Place</strong> at the <strong>NIT Tiruchirappalli Ideathon</strong> (AI for All Track, TCS Foundation &amp; IndiaAI Initiative).' },
  { date: 'Feb.2026', html: 'Built <a href="https://github.com/RiteeshTM/Federated-Decentralized-Social-Networking-Platform" target="_blank" rel="noopener">Nexiverse</a>, a federated social network with ActivityPub / Mastodon interoperability.' },
  { date: 'Jan.2026', html: 'Built <a href="https://github.com/USER1043/VoiceDrivenFinanceSystem" target="_blank" rel="noopener">VoxFin</a>, a voice-driven finance backend using Whisper and FLAN-T5.' },
  { date: 'Aug.2025', html: 'Earned the <strong>Advanced Certificate in Machine Learning and Data Science</strong> from the IIT Madras BS Programme.' },
  { date: 'Sep.2024', html: 'Ranked <strong>8th</strong> in the <strong>AWS DeepRacer Virtual Race</strong> (AWS Cloud Club, IIT Madras).' },
  { date: 'Sep.2024', html: 'Completed the <strong>Foundation Level in Programming and Data Science</strong> from the IIT Madras BS Programme.' },
  { date: 'Aug.2024', html: 'Earned <strong>AWS Cloud Quest: Cloud Practitioner</strong>.' },
]

export const projects = [
  {
    title: 'SentraGrade – Explainable OOD Detection',
    stack: 'TensorFlow, CNN, Grad-CAM',
    period: 'Aug 2026 – Present',
    points: [
      'Building an explainable out-of-distribution (OOD) detection pipeline for automated fruit/vegetable grading on a 6-class, ~10K-image produce dataset, comparing a supervised ResNet50 baseline across a 6-fold leave-one-class-out (LOCO) protocol.',
      'Implementing and benchmarking three OOD scoring methods (Energy, MSP, Prototype Distance) with AUROC / FPR@95 evaluation, while handling class imbalance via class-weighted loss.',
    ],
    links: [{ label: 'code', href: 'https://github.com/RiteeshTM/SentraGrade' }],
  },
  {
    title: 'Canary – API Breaking-Change Watchdog',
    stack: 'TypeScript, Babel AST, Vitest, Groq LLM API',
    period: 'Aug 2026',
    points: [
      'A CLI that statically analyzes JS/TS codebases via AST parsing (@babel/parser, @babel/traverse) instead of brittle regex matching, using a 5-stage pipeline (registry → scan → matcher → explanation → report) with variable-binding resolution across aliasing and destructuring.',
      'Integrated an LLM API to generate context-aware fix suggestions, with automatic fallback to static guidance.',
    ],
    links: [{ label: 'code', href: 'https://github.com/RiteeshTM/canary' }],
  },
  {
    title: 'Nexiverse – Federated Decentralized Social Network',
    stack: 'Go, React/TypeScript, MongoDB, ActivityPub, Docker',
    period: 'Feb 2026',
    points: [
      'Architected a full-stack federated social platform (Go backend, MongoDB, React/TypeScript frontend) using a layered handler-service-repository architecture and a GitHub Actions CI pipeline.',
      'Implemented a cross-instance federation protocol via signed HTTP inbox/outbox delivery, extended with ActivityPub and WebFinger for Mastodon interoperability, plus a WebSocket layer for real-time notifications and live updates.',
    ],
    links: [{ label: 'code', href: 'https://github.com/RiteeshTM/Federated-Decentralized-Social-Networking-Platform' }],
  },
  {
    title: 'VoxFin – Voice-Driven Finance System',
    stack: 'FastAPI, Supabase, Redis, Whisper, FLAN-T5',
    period: 'Jan 2026',
    points: [
      'Developed a voice-first finance backend enabling natural-language expense tracking via API.',
      'Integrated FLAN-T5 intent detection with OpenAI Whisper-based voice processing and JWT authentication.',
    ],
    links: [{ label: 'code', href: 'https://github.com/USER1043/VoiceDrivenFinanceSystem' }],
  },
]

export const achievements = [
  {
    date: 'Sep 2026',
    org: 'Amazon',
    title: 'Amazon ML Challenge 2026 – Top 1,000 (Rank 735)',
    desc: 'Ranked 735 among 8,000+ teams with an overall score of 0.9835.',
  },
  {
    date: 'Feb 2026',
    org: 'NIT Tiruchirappalli',
    title: 'Ideathon – 1st Place',
    desc: 'AI for All Track (TCS Foundation & IndiaAI Initiative), Digital Infrastructure Services Track.',
  },
  {
    date: 'Sep 2024',
    org: 'AWS Cloud Club, IIT Madras',
    title: 'AWS DeepRacer Virtual Race – Ranked 8th',
    desc: 'Reinforcement learning race.',
  },
]

export const education = [
  {
    institution: 'Amrita Vishwa Vidyapeetham, Coimbatore',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2023 – 2027',
    score: 'CGPA: 8.94 / 10',
  },
  {
    institution: 'Indian Institute of Technology Madras',
    degree: 'BS in Data Science and Applications',
    period: '2023 – 2027',
    score: 'CGPA: 8.2 / 10',
  },
  {
    institution: 'Srimathi Sundaravalli Memorial School, Chennai',
    degree: 'SSC',
    period: '2022 – 2023',
    score: '480 / 500',
  },
  {
    institution: 'Srimathi Sundaravalli Memorial School, Chennai',
    degree: 'HSC',
    period: '2020 – 2021',
    score: '463 / 500',
  },
]

export const skills = [
  { label: 'Languages', items: 'Python, Java, Go, C, JavaScript, SQL' },
  { label: 'Backend / Infra', items: 'FastAPI, Flask, REST APIs, Redis, Docker, Git, Linux, Postman, CI/CD (GitHub Actions)' },
  { label: 'Cloud', items: 'AWS, Azure' },
  { label: 'Databases', items: 'MySQL, PostgreSQL, MongoDB, SQLite, Vector DB (Chroma)' },
  { label: 'AI / ML', items: 'Machine Learning, Deep Learning, TensorFlow, Hugging Face Transformers, Scikit-learn, NumPy, Pandas, Prompt Engineering, Embeddings, RAG, Vector Databases, Multi-Agent Orchestration, Groq / OpenAI APIs' },
]

export const certifications = [
  {
    title: 'Diploma in Programming',
    issuer: 'IIT Madras BS in Data Science Programme',
    date: 'Oct 2026',
  },
  {
    title: 'Advanced Certificate in Machine Learning and Data Science',
    issuer: 'IIT Madras BS Programme',
    date: 'Aug 2025',
    href: 'https://drive.google.com/file/d/1sCXMMtGNCFzJZXkoGHsAxhjoDsHmgwK6/view',
  },
  {
    title: 'Foundation Level in Programming and Data Science',
    issuer: 'IIT Madras BS Programme',
    date: 'Sep 2024',
    href: 'https://drive.google.com/file/d/1FOsaRfCcp4dk4JRprNlCygfNr1pd3ZAy/view',
  },
  {
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Aug 2024',
  },
  {
    title: 'Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'Jul 2023',
    href: 'https://learn.microsoft.com/en-us/users/riteeshmeganathan-6816/credentials/71ed5effd7d09397',
  },
]

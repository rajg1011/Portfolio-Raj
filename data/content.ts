export const projects = [
  {
    id: 1,
    name: 'NutriCal',
    description: 'Calorie tracking PWA with a chatbot that answers from your own meal history, and a background agent that reads your logs and sends personalised reminders. Jobs run on AWS Lambda through SQS, Redis holds state, and every LLM call is traced in Langfuse.',
    tags: ['React', 'Node.js', 'Express', 'OpenAI', 'Supabase', 'AWS Lambda', 'SQS', 'Redis', 'Langfuse'],
    url: 'https://nutri-cal.pages.dev',
  },
  {
    id: 2,
    name: 'Resume MCP Server',
    description: 'Personal MCP server built with the TypeScript SDK. Exposes 4 custom tools that let an LLM run semantic search and structured queries over local data in real time, served over Streamable HTTP.',
    tags: ['TypeScript', 'MCP', 'Semantic Search', 'Streamable HTTP'],
    url: 'https://github.com/rajg1011/Resume-MCP-Server',
  },
  {
    id: 3,
    name: 'Face Attendance',
    description: 'Face recognition attendance system powered by the buffalo_sc model. Detects, identifies, and logs presence in real time. No badges, no manual entry.',
    tags: ['Python', 'InsightFace', 'OpenCV', 'NumPy', 'Streamlit'],
    url: 'https://github.com/rajg1011/Face-Attendance-System',
  },
  {
    id: 4,
    name: 'We Care',
    description: 'Web platform showcasing 20+ physiotherapy techniques with dynamic content and smooth sliders.',
    tags: ['Node.js', 'MongoDB', 'EJS', 'JavaScript', 'Swiper.js'],
    url: 'https://github.com/rajg1011/We-Care-Web-Project',
  },
  {
    id: 5,
    name: 'Dental Clinic',
    description: 'Client website for a dental clinic. Built with Next.js for SEO, email-based appointment booking, and deployed on Cloudflare Workers.',
    tags: ['Next.js', 'Cloudflare Workers', 'Email', 'SEO'],
    url: 'https://www.completedentalcareclinic.com',
  },
]

export const skills = [
  { name: 'LLM Integration', category: 'AI' as const },
  { name: 'MCP Server', category: 'AI' as const },
  { name: 'RAG pipelines', category: 'AI' as const },
  { name: 'Agentic Workflows', category: 'AI' as const },
  { name: 'Function Calling', category: 'AI' as const },
  { name: 'OpenAI API / Vercel AI SDK', category: 'AI' as const },
  { name: 'Langfuse', category: 'AI' as const },
  { name: 'JavaScript', category: 'Language' as const },
  { name: 'TypeScript', category: 'Language' as const },
  { name: 'SQL', category: 'Language' as const },
  { name: 'React', category: 'Framework' as const },
  { name: 'Next.js', category: 'Framework' as const },
  { name: 'Node.js', category: 'Framework' as const },
  { name: 'Express', category: 'Framework' as const },
  { name: 'Tailwind CSS', category: 'Framework' as const },
  { name: 'PostgreSQL', category: 'Database' as const },
  { name: 'MongoDB', category: 'Database' as const },
  { name: 'Redis', category: 'Database' as const },
  { name: 'Docker', category: 'Tool' as const },
  { name: 'AWS (Lambda, SQS, S3, EC2, ECS, ECR, Amplify, CloudWatch)', category: 'Tool' as const },
  { name: 'Kafka', category: 'Tool' as const },
  { name: 'Cloudflare Workers', category: 'Tool' as const }
]

export const bio = {
  paragraph: [
    'I work at the seams - where services meet a broker, where a model meets a real backend.',
    'Node, Kafka, Postgres, AWS, and the LLM tooling layer.',
    'I like making things work.',
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'Supplymint',
      period: 'Nov 2025 - Present',
      detail: 'Built an AI procurement assistant on MCP and Claude, AI document pipelines that verify vendor data against GST rules, PDF generation on AWS Lambda + SQS for 1,000-page exports, WeChat OAuth that helped sign two clients, and CI/CD to ECS Fargate.',
    },
    {
      role: 'IT Intern',
      company: 'Kochar Infotech',
      period: 'Sep 2024 - Sep 2025',
      detail: 'Built a content quality scoring service used by seven enterprise accounts including Flipkart and MAF, cutting manual revision rounds by ~80%. Owned multi-tenant email, and rebuilt auth screens across React, NestJS, and Angular.',
    },
  ],
  education: 'B.E. in CS - Chitkara University, 2025 (CGPA 9.3)',
  offscreen: 'Books, chai, and long conversations.',
  currently: {
    status: 'Open to opportunities',
    location: 'Gurugram, India',
    experience: '2+ years (incl. internship)',
  },
}

export const contact = {
  email: 'rajg1110.dev@gmail.com',
  github: 'https://github.com/rajg1011',
  linkedin: 'https://www.linkedin.com/in/rajg1110',
}

export const siteTagline = 'Think deeply. Build simply.'

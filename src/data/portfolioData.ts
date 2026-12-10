export type SkillDomain = 'all' | 'operations' | 'monitoring' | 'leadership';
export type ProjectCategory = 'all' | 'government' | 'monitoring' | 'operations';
export type ExperienceDomain = 'all' | 'operations' | 'monitoring' | 'governance';

export interface ProfileData {
  name: string;
  title: string;
  shortRole: string;
  organization: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  linkedinHandle: string;
  linkedinUrl: string;
  photoUrl: string;
  cvPdfUrl: string;
  heroHeadlinePrefix: string;
  heroHeadlineAccent: string;
  summary: string;
}

export interface SummaryHighlight {
  label: string;
  value: string;
  detail: string;
  accentColor: 'blue' | 'emerald' | 'amber' | 'cyan';
}

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  title: string;
  organization: string;
  status: string;
  summary: string;
  tools: string[];
  deliverables: string[];
  accentColor: 'blue' | 'emerald' | 'amber' | 'cyan';
}

export interface SkillCluster {
  id: string;
  domain: Exclude<SkillDomain, 'all'>;
  domainLabel: string;
  title: string;
  description: string;
  items: string[];
  accentColor: 'blue' | 'emerald' | 'amber';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  employmentType: string;
  location: string;
  summary: string;
  accentColor: 'blue' | 'emerald';
  deliverables: {
    text: string;
    domain: Exclude<ExperienceDomain, 'all'>;
  }[];
}

export interface ReferencePerson {
  name: string;
  role: string;
  organization: string;
  phone: string;
  email: string;
}

export const PROFILE: ProfileData = {
  name: 'D.M. Ajmain Shaharir',
  title: 'Administration & Project Monitoring Professional',
  shortRole: 'Admin & Project Monitoring',
  organization: 'Betopia Group',
  location: 'Dhaka, Bangladesh',
  phone: '+8801743-110547',
  phoneHref: 'tel:+8801743110547',
  email: 'ajmainshahrir@gmail.com',
  linkedinHandle: 'ajmain-shaharir',
  linkedinUrl: 'https://www.linkedin.com/in/ajmain-shaharir',
  photoUrl: '/assets/aistudio/Formal_Pic_for_me_46fa3154.png',
  cvPdfUrl: '/assets/aistudio/D.M._Ajmain_Shaharir_d0a798cb.pdf',
  heroHeadlinePrefix: 'Driving Precision in Operations &',
  heroHeadlineAccent: 'Project Monitoring.',
  summary:
    'Administration and project monitoring professional with experience in branch operations, documentation, reporting, project tracking, budget monitoring, stakeholder coordination, and team support. Skilled in MS Excel, MS Project, administrative reporting, and maintaining efficient day-to-day operations.',
};

export const SUMMARY_HIGHLIGHTS: SummaryHighlight[] = [
  {
    label: 'Current Role',
    value: 'Sr. Executive',
    detail: 'Admin & Legal · Betopia Group (May 2025 – Present)',
    accentColor: 'blue',
  },
  {
    label: 'Key Project',
    value: 'DYD-48 Project',
    detail: 'Dept. of Youth Development · Govt. Project Support',
    accentColor: 'emerald',
  },
  {
    label: 'Education',
    value: 'B.Sc. in CSE',
    detail: 'BUBT (2020 – 2023) · English Medium',
    accentColor: 'amber',
  },
  {
    label: 'Core Toolkit',
    value: 'Ops & Tracking',
    detail: 'MS Excel · MS Project · Legal & Compliance',
    accentColor: 'cyan',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dyd-48',
    index: '01',
    category: 'government',
    categoryLabel: 'Government Initiative',
    title: 'Department of Youth Development (DYD-48)',
    organization: 'e-Learning & Earning Ltd.',
    status: 'Current Project',
    summary:
      'Supported project administration, stakeholder coordination, structured documentation, and compliance reporting activities in alignment with government and organizational requirements.',
    tools: ['Project Administration', 'Documentation', 'Stakeholder Coordination', 'Reporting'],
    deliverables: [
      'Supported end-to-end project administration and coordination across program activities.',
      'Maintained structured documentation and operational records aligned with organizational standards.',
      'Prepared timely progress and administrative reports to support project governance.',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'milestone-dashboards',
    index: '02',
    category: 'monitoring',
    categoryLabel: 'Project Tracking & Analytics',
    title: 'MS Project & Excel Tracking Dashboards',
    organization: 'e-Learning & Earning Ltd.',
    status: 'Feb 2024 – Apr 2025',
    summary:
      'Developed and maintained project tracking tools and dashboards using MS Project and MS Excel to monitor milestones, timelines, resource utilization, and budget execution.',
    tools: ['MS Project', 'MS Excel', 'Milestone Tracking', 'Resource Analysis'],
    deliverables: [
      'Built structured tracking dashboards monitoring milestones, delivery timelines, and project health.',
      'Analyzed project performance data to identify resource utilization patterns and plan deviations.',
      'Collaborated with cross-functional teams to align timelines with client specifications.',
    ],
    accentColor: 'blue',
  },
  {
    id: 'branch-governance',
    index: '03',
    category: 'operations',
    categoryLabel: 'Branch Administration & Legal',
    title: 'Branch Operations & Compliance Framework',
    organization: 'Betopia Group',
    status: 'May 2025 – Present',
    summary:
      'Overseeing daily branch administration, regulatory adherence, confidential recordkeeping, asset control, and head-office liaison reporting to sustain high operational standards.',
    tools: ['Branch Operations', 'Legal Management', 'Asset Monitoring', 'Head Office Liaison'],
    deliverables: [
      'Streamlined scheduling, correspondence, confidential branch records, and operational reporting.',
      'Enforced adherence to company policies and regulatory compliance across all branch activities.',
      'Coordinated branch meetings, trainings, events, agenda preparation, and minute-taking.',
    ],
    accentColor: 'amber',
  },
  {
    id: 'budget-variance',
    index: '04',
    category: 'monitoring',
    categoryLabel: 'Financial & Variance Control',
    title: 'Budget Monitoring & Variance Reporting',
    organization: 'e-Learning & Earning Ltd.',
    status: 'Feb 2024 – Apr 2025',
    summary:
      'Tracked project budgets and expenditures against baseline allocations, producing variance reports and actionable deviation summaries for project leadership.',
    tools: ['Budget Monitoring', 'Variance Reporting', 'MS Excel', 'Expenditure Audit'],
    deliverables: [
      'Monitored ongoing project budgets and expenditures to ensure financial alignment.',
      'Prepared formal variance reports whenever actual spend or timelines diverged from plan.',
      'Provided data-backed insights to support corrective resource allocation decisions.',
    ],
    accentColor: 'cyan',
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'admin-legal',
    domain: 'operations',
    domainLabel: 'Operations Domain',
    title: 'Administration & Legal Management',
    description:
      'End-to-end oversight of daily branch workflows, confidential records, and regulatory compliance.',
    items: [
      'Administration & Operations',
      'Legal Management & Policy Adherence',
      'Asset & Office Resource Monitoring',
    ],
    accentColor: 'blue',
  },
  {
    id: 'branch-coordination',
    domain: 'operations',
    domainLabel: 'Operations Domain',
    title: 'Reporting & Documentation',
    description:
      'Structured operational reporting, executive correspondence, and head-office liaison governance.',
    items: [
      'Reporting & Documentation',
      'Confidential Branch Recordkeeping',
      'Meeting Agendas, Minutes & Scheduling',
    ],
    accentColor: 'blue',
  },
  {
    id: 'project-monitoring',
    domain: 'monitoring',
    domainLabel: 'Monitoring Domain',
    title: 'Project Monitoring & Planning',
    description:
      'Designing project plans, tracking milestones, analyzing deviations, and maintaining delivery health.',
    items: [
      'Project Monitoring & Health Analysis',
      'Project Management & Timeline Alignment',
      'Budget Monitoring & Variance Reports',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'software-tooling',
    domain: 'monitoring',
    domainLabel: 'Monitoring Domain',
    title: 'MS Excel & MS Project Tooling',
    description:
      'Building tracking dashboards, resource utilization sheets, and milestone schedules.',
    items: [
      'MS Excel (Dashboards & Data Analysis)',
      'MS Project (Timelines & Milestones)',
      'Resource Utilization & Deviation Tracking',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'leadership-teamwork',
    domain: 'leadership',
    domainLabel: 'Leadership Domain',
    title: 'Leadership & Coordination',
    description:
      'Supporting branch leadership and cross-functional teams with clear execution and ownership.',
    items: [
      'Leadership & Branch Liaison',
      'Cross-Functional Teamwork',
      'Time Management & Priority Control',
    ],
    accentColor: 'amber',
  },
  {
    id: 'communication-solving',
    domain: 'leadership',
    domainLabel: 'Leadership Domain',
    title: 'Communication & Problem-Solving',
    description:
      'Bridging branch teams, head office, and external stakeholders with structured resolution.',
    items: [
      'Effective Communication (English & Bangla)',
      'Structured Problem-Solving',
      'Stakeholder & Client Coordination',
    ],
    accentColor: 'amber',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'betopia-sr-exec',
    role: 'Sr. Executive, Admin & Legal Management',
    company: 'Betopia Group',
    period: '08 May 2025 – Present',
    employmentType: 'Full-Time · Administration & Compliance',
    location: 'Dhaka, Bangladesh',
    summary:
      'Leading branch administrative operations, legal compliance adherence, operational reporting, asset monitoring, and head-office liaison coordination.',
    accentColor: 'blue',
    deliverables: [
      {
        text: 'Oversee daily branch operations to ensure efficiency, accuracy, and compliance with organizational standards.',
        domain: 'operations',
      },
      {
        text: 'Manage administrative functions including documentation, scheduling, correspondence, and recordkeeping.',
        domain: 'operations',
      },
      {
        text: 'Prepare and maintain operational reports, performance data, and confidential branch records.',
        domain: 'monitoring',
      },
      {
        text: 'Provide administrative support to branch leadership and staff, ensuring smooth communication and workflow.',
        domain: 'operations',
      },
      {
        text: 'Ensure adherence to company policies and regulatory requirements across branch activities.',
        domain: 'governance',
      },
      {
        text: 'Coordinate branch meetings, trainings, and events, including agenda preparation and minute-taking.',
        domain: 'operations',
      },
      {
        text: 'Monitor office supplies, assets, and administrative resources for optimal usage.',
        domain: 'monitoring',
      },
      {
        text: 'Act as the primary liaison between the branch and head office, facilitating timely reporting and information flow.',
        domain: 'governance',
      },
    ],
  },
  {
    id: 'elearning-proj-mon',
    role: 'Executive, Project Monitoring',
    company: 'e-Learning & Earning Ltd.',
    period: '01 Feb 2024 – 30 Apr 2025',
    employmentType: 'Full-Time · Project Monitoring & Governance',
    location: 'Dhaka, Bangladesh',
    summary:
      'Built MS Project and Excel tracking dashboards, analyzed project health and resource utilization, monitored budgets, and coordinated cross-functional milestones including DYD-48 government project support.',
    accentColor: 'emerald',
    deliverables: [
      {
        text: 'Developed and maintained project tracking tools and dashboards using MS Project and Excel to monitor milestones, timelines, and budgets.',
        domain: 'monitoring',
      },
      {
        text: 'Analyzed project data and prepared detailed reports on project health, resource utilization, and deviations from plan.',
        domain: 'monitoring',
      },
      {
        text: 'Monitored project budgets and expenditures and prepared variance reports when required.',
        domain: 'governance',
      },
      {
        text: 'Collaborated with cross-functional teams to design and implement project plans, timelines, and milestones aligned with organizational goals and client specifications.',
        domain: 'operations',
      },
      {
        text: 'Supported project administration, coordination, documentation, and reporting activities for the Department of Youth Development (DYD-48 Government Project).',
        domain: 'governance',
      },
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science (B.Sc.) in Computer Science & Engineering',
  institution: 'Bangladesh University of Business & Technology (BUBT)',
  period: '2020 – 2023',
  instruction: 'Medium of Instruction: English',
};

export const TRAINING = {
  provider: 'SWISSCONTACT & CATCH Bangladesh Limited',
  title: 'Three-Day Capacity-Building Workshop for Training Service Providers in the ICT Sector',
  detail:
    'Intensive capacity-building program covering ICT training service delivery standards, coordination, and institutional quality practices.',
};

export const LANGUAGES = [
  { language: 'English', proficiency: 'Fluent' },
  { language: 'Bangla', proficiency: 'Fluent' },
];

export const REFERENCES: ReferencePerson[] = [
  {
    name: 'Md. Sayeed Ahmed Sabbir',
    role: 'SQA Engineer',
    organization: 'Truck Lagbe Ltd.',
    phone: '01637-970971',
    email: 'sayeedahmedsabbir@gmail.com',
  },
  {
    name: 'Md. Saifur Rahman',
    role: 'Assistant Professor & Chairman, Department of CSE',
    organization: 'Bangladesh University of Business & Technology (BUBT)',
    phone: '01746-507101',
    email: 'saifurs@gmail.com',
  },
];

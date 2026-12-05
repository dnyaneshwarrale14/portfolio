import {
  ExperienceItem,
  PersonalConfig,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

/**
 * ============================================================================
 * CONFIGURABLE PORTFOLIO DATA
 * Update your email, company name, employment dates, resume file,
 * or contact endpoint below in one single place.
 * ============================================================================
 */
export const PERSONAL_INFO: PersonalConfig = {
  name: 'Dnyaneshwar Rale',
  role: 'Software Tester | QA Engineer',
  headlineTitle: 'Software Tester | Quality Assurance Engineer',
  experience: '1.5 Years',
  location: 'Pune, Maharashtra, India',
  focusAreas: [
    'Manual Testing',
    'Web Application Testing',
    'Mobile Application Testing',
    'iOS Application Testing',
    'API Testing',
    'Automation Testing',
  ],
  heroIntro:
    'I am a passionate Software Tester with 1.5 years of experience in ensuring software quality through comprehensive testing practices. I specialize in Manual Testing, Web Application Testing, Mobile Application Testing, API Testing, and Automation Testing. I focus on identifying defects, improving application quality, and delivering seamless user experiences.',
  email: 'dnyaneshwarrale14@gmail.com',
  isEmailPlaceholder: false,
  phone: '9307657897',
  // Place your photo at public/profile.jpg (or set a custom image path/URL)
  profileImage: '/profile.jpg',
  linkedinUrl: 'https://www.linkedin.com/in/dnyaneshwar-rale-5420a422a',
  // Optional: Drop your PDF in /public and set '/Dnyaneshwar_Rale_Resume.pdf'
  resumeUrl: '',
  // Optional: Add a Formspree / backend endpoint URL (e.g. 'https://formspree.io/f/your-id')
  contactEndpoint: '',
};

export const HERO_METRICS = [
  { label: 'QA Experience', value: '1.5 Years', note: 'Web, Mobile & API' },
  { label: 'Enterprise Apps Tested', value: '6+', note: 'HR, Inventory, FinOps' },
  { label: 'Core Stack', value: 'Selenium + Java', note: 'POM, TestNG, Postman' },
  { label: 'Mobile Platforms', value: 'Android & iOS', note: 'Cross-device QA' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Methodical STLC Execution',
    description:
      'Structured testing across Agile sprints—from requirement walkthroughs and scenario design to regression sign-off and test summary reporting.',
  },
  {
    title: 'Root-Cause Defect Analysis',
    description:
      'Isolating defects with browser DevTools, API payload inspection, SQL verification, and device logs so developers receive actionable bug reports.',
  },
  {
    title: 'Functional & Regression Depth',
    description:
      'Safeguarding core business workflows, role-based permissions, and edge cases across web browsers, Android builds, and iOS applications.',
  },
  {
    title: 'Cross-Team Collaboration',
    description:
      'Partnering closely with developers, designers, and product managers to clarify acceptance criteria early and prevent defects before release.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'testing',
    title: 'Testing Skills',
    subtitle: 'Core manual, functional, exploratory & multi-platform QA coverage',
    skills: [
      { name: 'Manual Testing', level: 95, tag: 'Core' },
      { name: 'Functional Testing', level: 94, tag: 'Workflows' },
      { name: 'Regression Testing', level: 92, tag: 'Release Gate' },
      { name: 'Smoke Testing', level: 92, tag: 'Build Health' },
      { name: 'Sanity Testing', level: 90, tag: 'Targeted' },
      { name: 'Integration Testing', level: 88, tag: 'Modules' },
      { name: 'System Testing', level: 88, tag: 'End-to-End' },
      { name: 'UAT Testing', level: 86, tag: 'Business' },
      { name: 'Exploratory Testing', level: 90, tag: 'Edge Cases' },
      { name: 'Cross-Browser Testing', level: 90, tag: 'Web UI' },
      { name: 'Mobile Application Testing', level: 90, tag: 'Android' },
      { name: 'iOS Application Testing', level: 86, tag: 'iOS' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation Testing',
    subtitle: 'Maintainable browser automation frameworks & regression suites',
    skills: [
      { name: 'Selenium WebDriver', level: 84, tag: 'Web UI' },
      { name: 'Java', level: 82, tag: 'Language' },
      { name: 'TestNG', level: 84, tag: 'Test Runner' },
      { name: 'Maven', level: 80, tag: 'Build Tool' },
      { name: 'Page Object Model (POM)', level: 85, tag: 'Design Pattern' },
    ],
  },
  {
    id: 'api',
    title: 'API & Performance Testing',
    subtitle: 'Service-layer contract verification and load validation',
    skills: [
      { name: 'Postman', level: 90, tag: 'Collections' },
      { name: 'REST API Testing', level: 88, tag: 'JSON / Auth' },
      { name: 'JMeter', level: 76, tag: 'Load & Perf' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Defect tracking, version control, debugging & test documentation',
    skills: [
      { name: 'Jira', level: 92, tag: 'Defect Lifecycle' },
      { name: 'GitHub', level: 82, tag: 'Version Control' },
      { name: 'Android Studio', level: 80, tag: 'Logcat & Emulators' },
      { name: 'SQL', level: 82, tag: 'Data Validation' },
      { name: 'Chrome DevTools', level: 90, tag: 'Network / DOM' },
      { name: 'Excel / Google Sheets', level: 94, tag: 'Test Matrix' },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web & Mobile',
  'Workflow & Approvals',
  'Operations & Assets',
  'Role & Permissions',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hirekr',
    name: 'Hirekr',
    subtitle: 'Recruitment Management Platform',
    domain: 'HR Tech & Talent Acquisition',
    categories: ['Web & Mobile', 'Workflow & Approvals', 'Role & Permissions'],
    platforms: ['Web App', 'Mobile App', 'Email Notifications'],
    summary:
      'End-to-end recruitment SaaS enabling HR teams and hiring managers to launch hiring campaigns, screen candidates, schedule interviews, and track approvals across web and mobile.',
    modules: [
      'Campaign Management',
      'Candidate Management',
      'Interview Scheduling',
      'Hiring Request',
      'HR and Admin workflows',
      'Email Notification Testing',
      'Web and Mobile Application Testing',
    ],
    testingCoverage: [
      'Functional Testing',
      'End-to-End Workflow',
      'Role & Permission QA',
      'Mobile & Cross-Browser',
      'API Validation',
    ],
    qaHighlights: [
      'Validated multi-stage candidate pipeline transitions from application intake to interview feedback and offer approval.',
      'Verified automated email triggers and template variables for interview invites, reschedules, and status updates.',
      'Tested strict HR vs. Admin role access boundaries across web and mobile recruitment workflows.',
    ],
    tools: ['Jira', 'Postman', 'Chrome DevTools', 'Android Studio', 'Selenium WebDriver'],
  },
  {
    id: 'stokly',
    name: 'Stokly',
    subtitle: 'Inventory Management System',
    domain: 'Supply Chain & Warehouse Operations',
    categories: ['Operations & Assets', 'Role & Permissions'],
    platforms: ['Web App', 'REST APIs'],
    summary:
      'Multi-warehouse inventory control platform managing SKU catalogs, goods receipts, outbound deliveries, inter-warehouse stock transfers, audit trails, and role-governed reporting.',
    modules: [
      'Item Management',
      'Warehouse Management',
      'Goods Receipt and Delivery',
      'Stock Transfer',
      'Inventory History',
      'Reports and User Permissions',
    ],
    testingCoverage: [
      'Data Integrity & SQL',
      'Role & Permissions',
      'Regression Testing',
      'Boundary Value QA',
      'Report Validation',
    ],
    qaHighlights: [
      'Verified real-time stock ledger calculations across Goods Receipt, Delivery, and inter-warehouse Stock Transfer transactions.',
      'Tested negative stock prevention, batch quantity validations, and immutable Inventory History logging.',
      'Validated granular warehouse manager vs. viewer permissions and exported stock report accuracy.',
    ],
    tools: ['Jira', 'SQL', 'Postman', 'Chrome DevTools', 'Excel / Google Sheets'],
  },
  {
    id: 'trakilo',
    name: 'Trakilo',
    subtitle: 'Asset Management System',
    domain: 'Enterprise Asset Lifecycle',
    categories: ['Operations & Assets', 'Web & Mobile'],
    platforms: ['Web App', 'QR Scanning / Mobile'],
    summary:
      'Centralized enterprise asset tracking solution supporting asset onboarding, bulk CSV/Excel imports, QR code generation, inter-department movement, and scheduled health audits.',
    modules: [
      'Asset Creation and Management',
      'Asset Movement',
      'Asset Import',
      'QR Code Generation',
      'Employee and Department Management',
      'Audit and Health Check',
    ],
    testingCoverage: [
      'Bulk Import Validation',
      'QR Code & Scan QA',
      'Functional & System',
      'Audit Workflow',
      'UI/UX Verification',
    ],
    qaHighlights: [
      'Executed positive and negative test scenarios for bulk Asset Import templates (duplicate serials, invalid formats, partial failures).',
      'Verified unique QR code generation and asset lookup accuracy during physical audit and health check cycles.',
      'Validated asset custody transfers between employees and departments with complete movement history tracking.',
    ],
    tools: ['Jira', 'Chrome DevTools', 'Postman', 'SQL', 'Android Studio'],
  },
  {
    id: 'proqura',
    name: 'Proqura',
    subtitle: 'Procurement Management System',
    domain: 'Procurement & Vendor Operations',
    categories: ['Web & Mobile', 'Workflow & Approvals'],
    platforms: ['Web App', 'Mobile App (Android / iOS)'],
    summary:
      'Digital procurement platform streamlining purchase requisitions, multi-level approval hierarchies, vendor onboarding, and on-the-go mobile approvals.',
    modules: [
      'Purchase Requests',
      'Approval Workflows',
      'Vendor Management',
      'Procurement Process Testing',
      'Mobile Application Testing',
    ],
    testingCoverage: [
      'Approval Hierarchy QA',
      'Mobile App Testing',
      'iOS & Android Parity',
      'Integration Testing',
      'Regression Suite',
    ],
    qaHighlights: [
      'Tested multi-tier approval routing, rejection/re-submission loops, and budget threshold escalations.',
      'Performed mobile application testing for approvers reviewing purchase requests, attachments, and vendor details.',
      'Validated vendor onboarding workflows, tax/GST field validations, and purchase order status synchronization.',
    ],
    tools: ['Jira', 'Android Studio', 'Postman', 'Chrome DevTools', 'TestNG'],
  },
  {
    id: 'spendmint',
    name: 'Spendmint',
    subtitle: 'Expense Management System',
    domain: 'FinOps & Corporate Reimbursements',
    categories: ['Workflow & Approvals', 'Role & Permissions'],
    platforms: ['Web App', 'REST APIs'],
    summary:
      'Corporate expense and reimbursement platform handling employee expense claims, policy approvals, fund disbursement, advance settlements, and financial dashboards.',
    modules: [
      'Expense Requests',
      'Approval Workflows',
      'Fund Disbursement',
      'Settlement Management',
      'Dashboard and Reports',
    ],
    testingCoverage: [
      'Financial Calculation QA',
      'Workflow State Machine',
      'API Response Validation',
      'Dashboard & Filters',
      'UAT Support',
    ],
    qaHighlights: [
      'Verified end-to-end financial state transitions from Expense Request submission to Fund Disbursement and final Settlement.',
      'Tested receipt attachment limits, duplicate claim guards, tax/currency rounding, and partial settlement calculations.',
      'Cross-checked Dashboard summary totals and date-range report exports against backend API responses.',
    ],
    tools: ['Postman', 'SQL', 'Jira', 'Chrome DevTools', 'Excel / Google Sheets'],
  },
  {
    id: 'kagazhub',
    name: 'Kagazhub',
    subtitle: 'Document Management System',
    domain: 'Enterprise Content & Collaboration',
    categories: ['Operations & Assets', 'Role & Permissions'],
    platforms: ['Web App', 'Cloud Storage APIs'],
    summary:
      'Secure document repository supporting structured uploads, in-browser previews, version history tracking, taxonomy tags, and permission-controlled document sharing.',
    modules: [
      'Document Upload',
      'Document Preview and Download',
      'Version History',
      'Categories and Tags',
      'Document Sharing',
    ],
    testingCoverage: [
      'File Handling & MIME QA',
      'Access & Sharing Matrix',
      'Version Control QA',
      'Cross-Browser Testing',
      'Exploratory Testing',
    ],
    qaHighlights: [
      'Validated file upload constraints (file types, size caps, special characters in filenames) and reliable preview/download behavior.',
      'Verified sequential Version History tracking, rollback checks, and metadata retention across document revisions.',
      'Tested granular sharing links (view-only vs. edit access, revoked access handling) and category/tag search filters.',
    ],
    tools: ['Jira', 'Chrome DevTools', 'Postman', 'Selenium WebDriver', 'GitHub'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'qa-engineer-exp',
    role: 'Software Tester / QA Engineer',
    company: 'Imperative Business Ventures Private Limited',
    isCompanyConfigurable: false,
    location: 'Pune, Maharashtra, India',
    // TODO: Replace with your exact start and end dates
    duration: 'Employment Dates Configurable • 1.5 Years',
    isDurationConfigurable: true,
    experienceBadge: '1.5 Years Experience',
    summary:
      'Owned end-to-end quality assurance across multiple web and mobile business applications—combining thorough manual testing, REST API verification, and Selenium WebDriver automation to ship reliable releases.',
    responsibilities: [
      'Testing web and mobile applications across browsers, Android devices, and iOS builds.',
      'Preparing comprehensive test scenarios and structured test cases from product requirements.',
      'Performing functional and regression testing across sprints and release candidates.',
      'Identifying, reproducing, and reporting software defects with clear evidence in Jira.',
      'Conducting REST API testing and payload/status validation using Postman.',
      'Performing automation testing using Selenium WebDriver with Java, TestNG, Maven, and Page Object Model.',
      'Collaborating closely with developers and product teams for root-cause analysis and defect resolution.',
      'Performing thorough retesting after bug fixes and verifying zero regression impact.',
    ],
    highlights: [
      'Tested 6+ multi-module business systems covering HR, Inventory, Asset, Procurement, Expense, and Document workflows.',
      'Strengthened release confidence through reusable regression checklists and Page Object Model automation scripts.',
    ],
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

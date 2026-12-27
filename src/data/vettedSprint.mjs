// VettedSprint is an ongoing TechyJaunt capstone. Keep the case study honest:
// "designed" covers specifications and requirements Paul has produced;
// "implemented" stays empty until controls are actually built and can be shown.
// Only add evidence (documents, diagrams, screenshots) approved for public sharing.
export const vettedSprint = {
  slug: 'vettedsprint',
  title: 'VettedSprint',
  subtitle: 'Building security into a skills assessment and talent verification platform.',
  year: '2026',
  technologies: 'Security architecture, RBAC, IAM, Data isolation, CI/CD security, Security monitoring',
  categories: 'Cybersecurity · Application Security',
  filters: ['sorting-cybersecurity'],
  image: '/assets/security/vettedsprint-cover.svg',
  projectImg: [],
  status: 'In progress',
  excerpt: 'Building security into a skills assessment and talent verification platform through application security, IAM, security architecture and DevSecOps.',
  description: [
    'VettedSprint is a skills assessment and talent verification platform that helps organisations evaluate candidates through structured, job-linked assessments, independent reviews and verified results.',
    'As part of the cybersecurity team on this TechyJaunt capstone, I contribute to designing the security controls and processes that protect candidate information, employer data and assessment integrity. My focus spans DevSecOps, application security, identity and access management, and security monitoring.',
  ],
  conclusion: [
    'Ongoing: security design, requirements alignment and implementation preparation.',
    'The work so far is design-stage: specifications, requirements and test scenarios. Implemented controls such as CI/CD scanning and monitoring will be added here as they are built.',
  ],
  nextProjectSlug: 'sign-in-triage-lab',
  caseStudy: {
    role: 'Cybersecurity Team Member — DevSecOps & Monitoring, with Application Security & IAM',
    project: 'TechyJaunt Capstone — Group 2',
    focus: ['Security architecture', 'RBAC', 'Identity protection', 'Data isolation', 'CI/CD security', 'Security monitoring'],
    challengeIntro: 'The platform handles sensitive information, including candidate identities, assessment submissions, employer information and evaluation results. Security had to be considered from the design stage, particularly around:',
    challenge: [
      'Protecting candidate identities and preserving anonymity during assessment reviews.',
      'Preventing employers from accessing another organisation’s applicants and results.',
      'Ensuring assessment scores and reviews cannot be manipulated.',
      'Establishing appropriate authentication and access permissions.',
      'Protecting uploaded assessment resources and submissions.',
      'Ensuring reports can be verified without exposing confidential information.',
    ],
    contributions: [
      {
        title: 'Security architecture & requirements',
        paragraphs: [
          'Collaborated with the cybersecurity team to review the product requirements, identify security risks and define security requirements.',
          'Contributed to the review of the security architecture, including trust boundaries, data protection requirements, threat scenarios and security responsibilities across development tracks.',
        ],
        items: [],
      },
      {
        title: 'Identity & access management',
        paragraphs: [
          'Developed a draft role-based access control (RBAC) specification and permission matrix covering candidates, employers and administrative permission groups, with proposed access restrictions for:',
        ],
        items: [
          'Candidate records and assessment submissions.',
          'Employer-specific job openings and applicant data.',
          'Administrative functions and privileged access.',
          'Assessment reviews, scoring and result approval.',
          'Report access and authenticity verification.',
        ],
      },
      {
        title: 'Candidate privacy & data isolation',
        paragraphs: [
          'Worked on security requirements for anonymous candidate identification and employer data isolation, so that employers only access authorised information for their own job openings while candidate identity mappings stay restricted.',
        ],
        items: [],
      },
      {
        title: 'DevSecOps & security monitoring',
        paragraphs: [
          'Contributing to planning how security practices fit into the development lifecycle, including:',
        ],
        items: [
          'Repository security reviews.',
          'Automated security checks in CI/CD pipelines.',
          'Dependency and vulnerability scanning.',
          'Secure handling of credentials and secrets.',
          'Security event logging and monitoring requirements.',
        ],
      },
      {
        title: 'Security testing & assurance',
        paragraphs: [
          'Collaborated across cybersecurity workstreams to define security acceptance criteria and test scenarios covering authentication, access control, candidate privacy, assessment integrity and report verification.',
        ],
        items: [],
      },
    ],
    deliverables: [
      'Security architecture review and recommendations.',
      'Authentication and access control security specification.',
      'Detailed RBAC permission matrix.',
      'Security requirements and risk review contributions.',
      'Proposed security monitoring requirements.',
      'Security acceptance criteria and test scenarios.',
    ],
    designed: [
      'Security architecture review: trust boundaries, data protection and threat scenarios.',
      'RBAC specification and permission matrix.',
      'Candidate anonymity and employer data isolation requirements.',
      'Security monitoring requirements.',
      'Security acceptance criteria and test scenarios.',
    ],
    implemented: [],
    implementedNote: 'CI/CD security workflows, dependency scanning and monitoring are planned. They will appear here, with evidence, once they are in place.',
    learning: [
      'This project has strengthened my understanding of how cybersecurity fits into real product development, particularly security by design, access control, data privacy, cross-functional collaboration and DevSecOps.',
      'It has also reinforced the importance of translating security requirements into practical controls that developers can implement and testers can validate.',
    ],
  },
};

export const site = {
  name: 'Gloria Page',
  initials: 'GP',
  focusAreas: ['AWS Cloud Engineering', 'Cloud Security', 'AI'],
  // Add your photo to /public, then replace null with '/gloria.jpg'.
  photo: '/gloria.png',
  contact: {
    linkedin: 'https://www.linkedin.com/in/gloriapage-cloudsec/',
    github: 'https://github.com/Gees1902',
    email: 'gloriappage@gmail.com',
  },
}

export const skills = [
  // AWS
  { name: 'AWS', group: 'Cloud' },
  { name: 'EC2', group: 'Cloud' },
  { name: 'S3', group: 'Cloud' },
  { name: 'Lambda', group: 'Cloud' },
  { name: 'CloudFront', group: 'Cloud' },
  { name: 'Systems Manager', group: 'Cloud' },

  // Identity and data protection
  { name: 'IAM', group: 'Security' },
  { name: 'Least Privilege', group: 'Security' },
  { name: 'MFA', group: 'Security' },
  { name: 'KMS & Encryption', group: 'Security' },
  { name: 'IAM Access Analyzer', group: 'Security' },

  // Networking
  { name: 'VPC', group: 'Networking' },
  { name: 'Network Segmentation', group: 'Networking' },
  { name: 'Security Groups', group: 'Networking' },
  { name: 'Network ACLs', group: 'Networking' },
  { name: 'VPC Flow Logs', group: 'Networking' },

  // Monitoring and detection
  { name: 'CloudWatch', group: 'Monitoring' },
  { name: 'CloudTrail', group: 'Monitoring' },
  { name: 'GuardDuty', group: 'Monitoring' },
  { name: 'Security Hub', group: 'Monitoring' },
  { name: 'AWS Config', group: 'Monitoring' },
  { name: 'EventBridge', group: 'Monitoring' },

  // Infrastructure as code
  { name: 'Terraform', group: 'Infrastructure as Code' },
  { name: 'CloudFormation', group: 'Infrastructure as Code' },
  { name: 'AWS CDK', group: 'Infrastructure as Code' },

  // Delivery and automation
  { name: 'GitHub Actions', group: 'CI/CD' },
  { name: 'Infrastructure Validation', group: 'CI/CD' },
  { name: 'Git & GitHub', group: 'CI/CD' },
  { name: 'AWS CLI', group: 'Automation' },
  { name: 'Security Automation', group: 'Automation' },

  // Languages and tools
  { name: 'Python', group: 'Languages' },
  { name: 'TypeScript', group: 'Languages' },
  { name: 'PowerShell', group: 'Languages' },
  { name: 'YAML', group: 'Languages' },
  { name: 'Linux / Ubuntu', group: 'Tools' },
  { name: 'Docker', group: 'Tools' },

  // Enterprise experience
  { name: 'Incident Management', group: 'Operations' },
  { name: 'Root Cause Analysis', group: 'Operations' },
  { name: 'Access Provisioning', group: 'Operations' },
  { name: 'Technical Documentation', group: 'Operations' },

  // Security and governance
  { name: 'Risk Assessment', group: 'Governance' },
  { name: 'Security Policies', group: 'Governance' },
]
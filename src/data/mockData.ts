/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceNowApp, ChecklistItem } from '../types';

export const mockServiceNowApps: ServiceNowApp[] = [
  {
    appId: "APP001",
    appName: "Customer Portal",
    applicationType: "Homegrown",
    businessOwner: "Jane Smith (VP Customer Relations)",
    technicalOwner: "John Doe (Lead Architect)",
    productOwner: "Sarah Jenkins (Director Consumer Products)",
    businessUnit: "Customer Experience",
    hostingModel: "AWS (EKS, Aurora PostgreSQL)",
    dataClassification: "Confidential",
    businessCriticality: "High",
    internetFacing: "Yes",
    authenticationMethod: "Enterprise SSO (OIdC / Okta)",
    environment: "Production",
    technologyStack: "React 19, Node.js v20, PostgreSQL, Tailwind",
    supportGroup: "Customer Platform Engineering",
    lastUpdated: "2026-05-30"
  },
  {
    appId: "APP002",
    appName: "Workday",
    applicationType: "SaaS",
    businessOwner: "HR Operations Support Tier 1",
    technicalOwner: "HR IT Support Lead",
    productOwner: "Markus Vance (HR Business Partner)",
    businessUnit: "Human Resources",
    hostingModel: "SaaS (SaaS-Vendor Hosted)",
    dataClassification: "Restricted",
    businessCriticality: "Critical",
    internetFacing: "Yes",
    authenticationMethod: "Enterprise SSO (SAML 2.0 / Okta)",
    environment: "Production",
    technologyStack: "Vendor Managed SaaS, Okta Integration",
    supportGroup: "Corporate HR Systems",
    lastUpdated: "2026-05-29"
  },
  {
    appId: "APP003",
    appName: "Internal Reporting Dashboard",
    applicationType: "COTS",
    businessOwner: "Finance Operations Unit",
    technicalOwner: "Finance IT Architect",
    productOwner: "Daniel Kuan (Lead Comptroller)",
    businessUnit: "Finance",
    dataClassification: "Internal",
    businessCriticality: "Medium",
    internetFacing: "No",
    hostingModel: "On-Premises (VMWare ESXi)",
    authenticationMethod: "Active Directory LDAP",
    environment: "Production",
    technologyStack: "Vendor Application (Tableau server), MSSQL Server",
    supportGroup: "Finance Application Support",
    lastUpdated: "2026-05-28"
  },
  {
    appId: "APP004",
    appName: "Payment Processing Platform",
    applicationType: "Homegrown",
    businessOwner: "Clara Oswald (Director Treasury)",
    technicalOwner: "Alistair Grier (Principal Security Engineer)",
    productOwner: "Marcus Cole (Merchant Relations)",
    businessUnit: "Finance & Fintech",
    hostingModel: "Google Cloud Platform (GCP Anthos)",
    dataClassification: "Restricted",
    businessCriticality: "Critical",
    internetFacing: "Yes",
    authenticationMethod: "Enterprise SSO + Contextual MFA",
    environment: "Production",
    technologyStack: "Spring Boot Java, Redis, PostgreSQL, Kafka",
    supportGroup: "Fintech Platform Pod",
    lastUpdated: "2026-05-15"
  },
  {
    appId: "APP005",
    appName: "HR Onboarding Application",
    applicationType: "Homegrown",
    businessOwner: "Amanda Thorne (Head of Talent)",
    technicalOwner: "Gary Busey (Lead Web Developer)",
    productOwner: "Tanya Adams (Talent Coordinator)",
    businessUnit: "Human Resources",
    hostingModel: "Azure (App Service, CosmosDB)",
    dataClassification: "Confidential",
    businessCriticality: "Medium",
    internetFacing: "No",
    authenticationMethod: "Enterprise SSO (Entra ID)",
    environment: "Production",
    technologyStack: "C# .NET Core, React, SQL Server",
    supportGroup: "HR Digital Tech Team",
    lastUpdated: "2026-05-20"
  },
  {
    appId: "APP006",
    appName: "Vendor Risk Management Tool",
    applicationType: "SaaS",
    businessOwner: "Gregory House (CISO Office)",
    technicalOwner: "Wilson James (Risk Management Analyst)",
    productOwner: "Allison Cameron (Third Party Lead)",
    businessUnit: "Information Security",
    hostingModel: "SaaS (OneTrust Cloud)",
    dataClassification: "Confidential",
    businessCriticality: "High",
    internetFacing: "Yes",
    authenticationMethod: "Enterprise SSO (SAML 2.0)",
    environment: "Production",
    technologyStack: "SaaS Vendor-managed platform",
    supportGroup: "Third-Party Risk Engineering",
    lastUpdated: "2026-05-02"
  },
  {
    appId: "APP007",
    appName: "Salesforce CRM",
    applicationType: "SaaS",
    businessOwner: "Nate Robinson (VP Sales)",
    technicalOwner: "Dianne Ross (CRM Specialist)",
    productOwner: "Kevin Hart (Sales Optimization)",
    businessUnit: "Global Sales",
    hostingModel: "SaaS (Salesforce Hyperforce)",
    dataClassification: "Confidential",
    businessCriticality: "High",
    internetFacing: "Yes",
    authenticationMethod: "Enterprise SSO w/ Custom Federated Claims",
    environment: "Production",
    technologyStack: "Lightning Component Framework, Apex",
    supportGroup: "Salesforce Ops Support",
    lastUpdated: "2026-05-18"
  },
  {
    appId: "APP008",
    appName: "ServiceNow",
    applicationType: "SaaS",
    businessOwner: "Stephen Strassburg (VP Corporate IT)",
    technicalOwner: "Reggie Miller (ITS Master Architect)",
    productOwner: "Leo Carter (Service Desk Lead)",
    businessUnit: "Corporate IT Operations",
    hostingModel: "SaaS (ServiceNow GovCloud)",
    dataClassification: "Restricted",
    businessCriticality: "Critical",
    internetFacing: "Yes",
    authenticationMethod: "Enterprise SSO SAML 2.0",
    environment: "Production",
    technologyStack: "ServiceNow ServiceNow Rome Platform",
    supportGroup: "ServiceNow Core Engineering",
    lastUpdated: "2026-05-25"
  },
  {
    appId: "APP009",
    appName: "Custom AI Assistant",
    applicationType: "Homegrown",
    businessOwner: "Lois Lane (Director AI Research)",
    technicalOwner: "Clark Kent (Security Architect)",
    productOwner: "Bruce Wayne (Direct AI Integration)",
    businessUnit: "Emerging Technology",
    hostingModel: "Google Cloud Platform (GKE - Vertex AI)",
    dataClassification: "Confidential",
    businessCriticality: "High",
    internetFacing: "No",
    authenticationMethod: "Enterprise SSO (Okta Identity Engine)",
    environment: "Staging/Production",
    technologyStack: "Python FastAPI, PyTorch, Gemini API, Pinecone, Next.js",
    supportGroup: "AI Enablement Guild",
    lastUpdated: "2026-05-31"
  },
  {
    appId: "APP010",
    appName: "Data Analytics Platform",
    applicationType: "COTS",
    businessOwner: "Sherlock Holmes (Chief Data Officer)",
    technicalOwner: "John Watson (Principal DevOps Engineer)",
    productOwner: "Irene Adler (Analytics Delivery Practitioner)",
    businessUnit: "Business Intelligence",
    hostingModel: "AWS EC2 and EBS on-isolate VPC",
    dataClassification: "Internal",
    businessCriticality: "Medium",
    internetFacing: "No",
    authenticationMethod: "Active Directory OIDC Gateway",
    environment: "Production",
    technologyStack: "Alteryx Server, Windows Server 2022, RDS SQL Server",
    supportGroup: "Data Platform Operations",
    lastUpdated: "2026-05-22"
  }
];

// Helper templates for the Homegrown Application Security Review Checklist
export const homegrownChecklistTemplate: ChecklistItem[] = [
  // A. Application Architecture
  { id: "HG-A1", category: "A. Application Architecture", title: "Architecture diagram is available", required: true },
  { id: "HG-A2", category: "A. Application Architecture", title: "Data flow diagram is available", required: false },
  { id: "HG-A3", category: "A. Application Architecture", title: "Trust boundaries are identified", required: false },
  { id: "HG-A4", category: "A. Application Architecture", title: "External integrations are documented", required: false },
  { id: "HG-A5", category: "A. Application Architecture", title: "APIs and endpoints are documented", required: false },
  { id: "HG-A6", category: "A. Application Architecture", title: "Application dependencies are documented", required: false },
  { id: "HG-A7", category: "A. Application Architecture", title: "Critical components are identified", required: false },

  // B. Authentication and Authorization
  { id: "HG-B1", category: "B. Authentication and Authorization", title: "Application uses enterprise SSO where applicable", required: true },
  { id: "HG-B2", category: "B. Authentication and Authorization", title: "Authentication is integrated with approved identity provider", required: false },
  { id: "HG-B3", category: "B. Authentication and Authorization", title: "Role-based access control is defined", required: false },
  { id: "HG-B4", category: "B. Authentication and Authorization", title: "Privileged access is limited and reviewed", required: false },
  { id: "HG-B5", category: "B. Authentication and Authorization", title: "Service accounts are documented", required: false },
  { id: "HG-B6", category: "B. Authentication and Authorization", title: "Access reviews are performed periodically", required: false },
  { id: "HG-B7", category: "B. Authentication and Authorization", title: "Session management controls are implemented", required: false },

  // C. Data Protection
  { id: "HG-C1", category: "C. Data Protection", title: "Data classification is documented", required: false },
  { id: "HG-C2", category: "C. Data Protection", title: "Sensitive data elements are identified", required: false },
  { id: "HG-C3", category: "C. Data Protection", title: "Data is encrypted in transit", required: false },
  { id: "HG-C4", category: "C. Data Protection", title: "Data is encrypted at rest", required: false },
  { id: "HG-C5", category: "C. Data Protection", title: "Secrets are not stored in code or configuration files", required: false },
  { id: "HG-C6", category: "C. Data Protection", title: "Approved secrets management solution is used", required: false },
  { id: "HG-C7", category: "C. Data Protection", title: "Data retention and deletion requirements are defined", required: false },

  // D. API Security
  { id: "HG-D1", category: "D. API Security", title: "APIs require authentication", required: false },
  { id: "HG-D2", category: "D. API Security", title: "APIs enforce authorization", required: false },
  { id: "HG-D3", category: "D. API Security", title: "Input validation is implemented", required: false },
  { id: "HG-D4", category: "D. API Security", title: "Rate limiting or abuse protection is considered", required: false },
  { id: "HG-D5", category: "D. API Security", title: "API logging is enabled", required: false },
  { id: "HG-D6", category: "D. API Security", title: "Sensitive data is not exposed in API responses", required: false },
  { id: "HG-D7", category: "D. API Security", title: "API documentation is available", required: false },

  // E. Secure SDLC
  { id: "HG-E1", category: "E. Secure SDLC", title: "Threat modeling has been completed or planned", required: false },
  { id: "HG-E2", category: "E. Secure SDLC", title: "SAST scan is completed", required: false },
  { id: "HG-E3", category: "E. Secure SDLC", title: "SCA scan is completed", required: false },
  { id: "HG-E4", category: "E. Secure SDLC", title: "DAST scan is completed where applicable", required: false },
  { id: "HG-E5", category: "E. Secure SDLC", title: "High and critical vulnerabilities are remediated", required: false },
  { id: "HG-E6", category: "E. Secure SDLC", title: "Secure coding practices are followed", required: false },
  { id: "HG-E7", category: "E. Secure SDLC", title: "CI/CD pipeline security controls are implemented", required: false },

  // F. Cloud / Infrastructure Security
  { id: "HG-F1", category: "F. Cloud / Infrastructure Security", title: "Hosting environment is documented", required: false },
  { id: "HG-F2", category: "F. Cloud / Infrastructure Security", title: "Network segmentation is defined", required: false },
  { id: "HG-F3", category: "F. Cloud / Infrastructure Security", title: "Security groups or firewall rules are reviewed", required: false },
  { id: "HG-F4", category: "F. Cloud / Infrastructure Security", title: "Public exposure is justified and approved", required: false },
  { id: "HG-F5", category: "F. Cloud / Infrastructure Security", title: "Infrastructure as Code is reviewed", required: false },
  { id: "HG-F6", category: "F. Cloud / Infrastructure Security", title: "Containers are scanned, if applicable", required: false },
  { id: "HG-F7", category: "F. Cloud / Infrastructure Security", title: "Approved base images are used", required: false },
  { id: "HG-F8", category: "F. Cloud / Infrastructure Security", title: "Logging and monitoring are enabled", required: false },

  // G. Logging, Monitoring, and Incident Response
  { id: "HG-G1", category: "G. Logging, Monitoring, and Incident Response", title: "Security-relevant events are logged", required: false },
  { id: "HG-G2", category: "G. Logging, Monitoring, and Incident Response", title: "Logs are forwarded to approved logging platform", required: false },
  { id: "HG-G3", category: "G. Logging, Monitoring, and Incident Response", title: "Authentication and authorization events are logged", required: false },
  { id: "HG-G4", category: "G. Logging, Monitoring, and Incident Response", title: "Administrative actions are logged", required: false },
  { id: "HG-G5", category: "G. Logging, Monitoring, and Incident Response", title: "Error logs do not expose sensitive data", required: false },
  { id: "HG-G6", category: "G. Logging, Monitoring, and Incident Response", title: "Alerting is configured for high-risk events", required: false },
  { id: "HG-G7", category: "G. Logging, Monitoring, and Incident Response", title: "Incident response contact is documented", required: false },

  // H. Compliance and Risk
  { id: "HG-H1", category: "H. Compliance and Risk", title: "Regulatory requirements are identified", required: false },
  { id: "HG-H2", category: "H. Compliance and Risk", title: "Known risks are documented", required: false },
  { id: "HG-H3", category: "H. Compliance and Risk", title: "Security exceptions are documented", required: false },
  { id: "HG-H4", category: "H. Compliance and Risk", title: "Risk acceptance process is followed where needed", required: false },
  { id: "HG-H5", category: "H. Compliance and Risk", title: "Business impact is understood", required: false },
  { id: "HG-H6", category: "H. Compliance and Risk", title: "Go-live risk decision is documented", required: false }
];

// Helper templates for the SaaS Application Security Review Checklist
export const saasChecklistTemplate: ChecklistItem[] = [
  // A. Vendor and Product Information
  { id: "SS-A1", category: "A. Vendor and Product Information", title: "Vendor name is documented", required: false },
  { id: "SS-A2", category: "A. Vendor and Product Information", title: "Product name is documented", required: false },
  { id: "SS-A3", category: "A. Vendor and Product Information", title: "Business owner is identified", required: false },
  { id: "SS-A4", category: "A. Vendor and Product Information", title: "Technical owner is identified", required: false },
  { id: "SS-A5", category: "A. Vendor and Product Information", title: "Use case is documented", required: false },
  { id: "SS-A6", category: "A. Vendor and Product Information", title: "Business justification is documented", required: false },
  { id: "SS-A7", category: "A. Vendor and Product Information", title: "Contract or procurement status is available", required: false },

  // B. Data and Privacy
  { id: "SS-B1", category: "B. Data and Privacy", title: "Data classification is documented", required: false },
  { id: "SS-B2", category: "B. Data and Privacy", title: "Sensitive data shared with SaaS provider is identified", required: false },
  { id: "SS-B3", category: "B. Data and Privacy", title: "Personal data or regulated data is identified", required: false },
  { id: "SS-B4", category: "B. Data and Privacy", title: "Data residency requirements are reviewed", required: false },
  { id: "SS-B5", category: "B. Data and Privacy", title: "Data retention and deletion terms are reviewed", required: false },
  { id: "SS-B6", category: "B. Data and Privacy", title: "Data export capability is understood", required: false },
  { id: "SS-B7", category: "B. Data and Privacy", title: "Privacy requirements are reviewed", required: false },

  // C. Identity and Access Management
  { id: "SS-C1", category: "C. Identity and Access Management", title: "Enterprise SSO is supported and enabled", required: true },
  { id: "SS-C2", category: "C. Identity and Access Management", title: "MFA is supported and enabled", required: false },
  { id: "SS-C3", category: "C. Identity and Access Management", title: "User provisioning and deprovisioning process is defined", required: false },
  { id: "SS-C4", category: "C. Identity and Access Management", title: "Role-based access control is available", required: false },
  { id: "SS-C5", category: "C. Identity and Access Management", title: "Admin roles are limited", required: false },
  { id: "SS-C6", category: "C. Identity and Access Management", title: "Access review process is defined", required: false },
  { id: "SS-C7", category: "C. Identity and Access Management", title: "Service accounts or API tokens are documented", required: false },

  // D. Vendor Security
  { id: "SS-D1", category: "D. Vendor Security", title: "Vendor security documentation is reviewed", required: false },
  { id: "SS-D2", category: "D. Vendor Security", title: "SOC 2, ISO 27001, or equivalent certification is available", required: true },
  { id: "SS-D3", category: "D. Vendor Security", title: "Penetration test summary is available, if applicable", required: false },
  { id: "SS-D4", category: "D. Vendor Security", title: "Vulnerability management process is documented", required: false },
  { id: "SS-D5", category: "D. Vendor Security", title: "Incident notification process is defined", required: false },
  { id: "SS-D6", category: "D. Vendor Security", title: "Subprocessors or third-party dependencies are documented", required: false },
  { id: "SS-D7", category: "D. Vendor Security", title: "Vendor risk assessment is completed or initiated", required: false },

  // E. Integration and API Security
  { id: "SS-E1", category: "E. Integration and API Security", title: "SaaS integrations are documented", required: false },
  { id: "SS-E2", category: "E. Integration and API Security", title: "API access is secured", required: false },
  { id: "SS-E3", category: "E. Integration and API Security", title: "API tokens are stored securely", required: false },
  { id: "SS-E4", category: "E. Integration and API Security", title: "Webhooks are protected", required: false },
  { id: "SS-E5", category: "E. Integration and API Security", title: "Data flows between SaaS and internal systems are documented", required: false },
  { id: "SS-E6", category: "E. Integration and API Security", title: "Least privilege access is applied", required: false },
  { id: "SS-E7", category: "E. Integration and API Security", title: "Integration ownership is defined", required: false },

  // F. Logging and Monitoring
  { id: "SS-F1", category: "F. Logging and Monitoring", title: "Audit logs are available", required: false },
  { id: "SS-F2", category: "F. Logging and Monitoring", title: "Admin activity logs are available", required: false },
  { id: "SS-F3", category: "F. Logging and Monitoring", title: "Authentication logs are available", required: false },
  { id: "SS-F4", category: "F. Logging and Monitoring", title: "Logs can be exported or integrated with enterprise logging tools", required: false },
  { id: "SS-F5", category: "F. Logging and Monitoring", title: "Alerting options are understood", required: false },
  { id: "SS-F6", category: "F. Logging and Monitoring", title: "Monitoring ownership is defined", required: false },

  // G. Business Continuity and Exit Strategy
  { id: "SS-G1", category: "G. Business Continuity and Exit Strategy", title: "Availability SLA is reviewed", required: false },
  { id: "SS-G2", category: "G. Business Continuity and Exit Strategy", title: "Backup and recovery capability is understood", required: false },
  { id: "SS-G3", category: "G. Business Continuity and Exit Strategy", title: "Disaster recovery capability is reviewed", required: false },
  { id: "SS-G4", category: "G. Business Continuity and Exit Strategy", title: "Data export process is documented", required: false },
  { id: "SS-G5", category: "G. Business Continuity and Exit Strategy", title: "Exit strategy is defined", required: false },
  { id: "SS-G6", category: "G. Business Continuity and Exit Strategy", title: "Vendor lock-in risk is understood", required: false },

  // H. Compliance and Risk
  { id: "SS-H1", category: "H. Compliance and Risk", title: "Compliance requirements are identified", required: false },
  { id: "SS-H2", category: "H. Compliance and Risk", title: "Vendor risk rating is documented", required: false },
  { id: "SS-H3", category: "H. Compliance and Risk", title: "Security exceptions are documented", required: false },
  { id: "SS-H4", category: "H. Compliance and Risk", title: "Contractual security requirements are reviewed", required: false },
  { id: "SS-H5", category: "H. Compliance and Risk", title: "Risk acceptance is documented where needed", required: false },
  { id: "SS-H6", category: "H. Compliance and Risk", title: "Final approval decision is recorded", required: false }
];

// Helper templates for the COTS Application Security Review Checklist
export const cotsChecklistTemplate: ChecklistItem[] = [
  // A. Product and Deployment Details
  { id: "CO-A1", category: "A. Product and Deployment Details", title: "Product name and version are documented", required: false },
  { id: "CO-A2", category: "A. Product and Deployment Details", title: "Vendor name is documented", required: false },
  { id: "CO-A3", category: "A. Product and Deployment Details", title: "Deployment model is identified", required: false },
  { id: "CO-A4", category: "A. Product and Deployment Details", title: "Hosting environment is documented", required: false },
  { id: "CO-A5", category: "A. Product and Deployment Details", title: "Business owner is identified", required: false },
  { id: "CO-A6", category: "A. Product and Deployment Details", title: "Technical owner is identified", required: false },
  { id: "CO-A7", category: "A. Product and Deployment Details", title: "Support model is documented", required: false },

  // B. Configuration Security
  { id: "CO-B1", category: "B. Configuration Security", title: "Secure configuration baseline is available", required: false },
  { id: "CO-B2", category: "B. Configuration Security", title: "Default passwords are changed", required: true },
  { id: "CO-B3", category: "B. Configuration Security", title: "Unused features are disabled", required: false },
  { id: "CO-B4", category: "B. Configuration Security", title: "Admin access is restricted", required: false },
  { id: "CO-B5", category: "B. Configuration Security", title: "Hardening guidance is reviewed", required: false },
  { id: "CO-B6", category: "B. Configuration Security", title: "Patch management process is defined", required: false },
  { id: "CO-B7", category: "B. Configuration Security", title: "Configuration ownership is documented", required: false },

  // C. Identity and Access
  { id: "CO-C1", category: "C. Identity and Access", title: "Enterprise authentication is supported where possible", required: false },
  { id: "CO-C2", category: "C. Identity and Access", title: "Role-based access is configured", required: false },
  { id: "CO-C3", category: "C. Identity and Access", title: "Privileged access is limited", required: false },
  { id: "CO-C4", category: "C. Identity and Access", title: "Access review process is defined", required: false },
  { id: "CO-C5", category: "C. Identity and Access", title: "Local accounts are minimized", required: false },
  { id: "CO-C6", category: "C. Identity and Access", title: "Service accounts are documented", required: false },

  // D. Data Protection
  { id: "CO-D1", category: "D. Data Protection", title: "Sensitive data processed by the application is identified", required: false },
  { id: "CO-D2", category: "D. Data Protection", title: "Encryption in transit is enabled", required: true },
  { id: "CO-D3", category: "D. Data Protection", title: "Encryption at rest is enabled where supported", required: false },
  { id: "CO-D4", category: "D. Data Protection", title: "Backup data protection is defined", required: false },
  { id: "CO-D5", category: "D. Data Protection", title: "Data retention requirements are documented", required: false },
  { id: "CO-D6", category: "D. Data Protection", title: "Data deletion process is understood", required: false },

  // E. Integration and Network Security
  { id: "CO-E1", category: "E. Integration and Network Security", title: "Network connectivity is documented", required: false },
  { id: "CO-E2", category: "E. Integration and Network Security", title: "Inbound and outbound connections are reviewed", required: false },
  { id: "CO-E3", category: "E. Integration and Network Security", title: "Firewall rules are reviewed", required: false },
  { id: "CO-E4", category: "E. Integration and Network Security", title: "Integrations are documented", required: false },
  { id: "CO-E5", category: "E. Integration and Network Security", title: "API or file transfer mechanisms are secured", required: false },
  { id: "CO-E6", category: "E. Integration and Network Security", title: "External access is justified", required: false },

  // F. Logging and Monitoring
  { id: "CO-F1", category: "F. Logging and Monitoring", title: "Application logging is enabled", required: false },
  { id: "CO-F2", category: "F. Logging and Monitoring", title: "Admin activity logging is enabled", required: false },
  { id: "CO-F3", category: "F. Logging and Monitoring", title: "Authentication logging is enabled", required: false },
  { id: "CO-F4", category: "F. Logging and Monitoring", title: "Logs are integrated with enterprise logging platform where possible", required: false },
  { id: "CO-F5", category: "F. Logging and Monitoring", title: "Monitoring ownership is defined", required: false },
  { id: "CO-F6", category: "F. Logging and Monitoring", title: "Alerting is configured for critical events", required: false },

  // G. Vulnerability and Patch Management
  { id: "CO-G1", category: "G. Vulnerability and Patch Management", title: "Product version is supported by vendor", required: false },
  { id: "CO-G2", category: "G. Vulnerability and Patch Management", title: "Patch process is defined", required: false },
  { id: "CO-G3", category: "G. Vulnerability and Patch Management", title: "Critical patches are applied within required timelines", required: false },
  { id: "CO-G4", category: "G. Vulnerability and Patch Management", title: "Vulnerability scans are performed where applicable", required: false },
  { id: "CO-G5", category: "G. Vulnerability and Patch Management", title: "End-of-life or unsupported versions are tracked", required: false },
  { id: "CO-G6", category: "G. Vulnerability and Patch Management", title: "Compensating controls are documented where needed", required: false },

  // H. Compliance and Risk
  { id: "CO-H1", category: "H. Compliance and Risk", title: "Regulatory requirements are identified", required: false },
  { id: "CO-H2", category: "H. Compliance and Risk", title: "Known risks are documented", required: false },
  { id: "CO-H3", category: "H. Compliance and Risk", title: "Security exceptions are captured", required: false },
  { id: "CO-H4", category: "H. Compliance and Risk", title: "Risk acceptance process is followed where needed", required: false },
  { id: "CO-H5", category: "H. Compliance and Risk", title: "Approval decision is recorded", required: false }
];

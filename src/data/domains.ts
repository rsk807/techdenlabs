export interface ProgressionStage {
  phase: string;
  title: string;
  skills: string[];
  badge: string;
}

export interface BuildItem {
  title: string;
  description: string;
  category?: string;
}

export interface CurriculumModule {
  moduleNumber: number;
  title: string;
  duration?: string;
  topics: string[];
  tools: string[];
  deliverable?: string;
}

export interface ToolItem {
  name: string;
  category: string;
  description?: string;
}

export interface IndustryProject {
  title: string;
  description: string;
  deliverables: string[];
  techStack: string[];
}

export interface CareerRole {
  role: string;
  demand: string;
  salaryRange?: string;
  description: string;
}

export interface BrochureInfo {
  title: string;
  version: string;
  filename: string;
  previewPath: string;
  downloadPath: string;
  size: string;
  totalModules: string;
  highlights: string[];
}

export interface DomainOverview {
  summary: string;
  pillars: {
    title: string;
    description: string;
  }[];
}

export interface DomainConfig {
  slug: string;
  aliases: string[];
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  iconName: "Cloud" | "GitBranch" | "ShieldAlert" | "HardDrive" | "Brain" | "Network" | "Database" | "Cpu" | "Layers";
  stats: {
    duration: string;
    modulesCount: string;
    projectsCount: string;
    labsCount: string;
    certification: string;
  };
  trainingFeatures: string[];
  overview: DomainOverview;
  progressionRoadmap: ProgressionStage[];
  whatYouWillBuild: BuildItem[];
  learningOutcomes: string[];
  curriculumModules: CurriculumModule[];
  toolsAndTechnologies: ToolItem[];
  industryProjects: IndustryProject[];
  careerPaths: CareerRole[];
  brochure: BrochureInfo;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedDomainSlugs: string[];
}

export const domainsData: DomainConfig[] = [
  // 1. AWS Cloud Computing
  {
    slug: "aws-cloud",
    aliases: ["aws", "cloud", "cloud-computing"],
    title: "AWS Cloud Computing",
    shortTitle: "AWS Cloud",
    badge: "Industry-Oriented Training Program",
    tagline: "Master AWS Core Services, High-Availability Architectures, Multi-Tier Systems, and Enterprise Cloud Infrastructure.",
    description: "Design, build, and deploy secure, scalable, and fault-tolerant cloud infrastructures on Amazon Web Services (AWS) using industry standard architectures.",
    iconName: "Cloud",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World Cloud Projects",
      labsCount: "Hands-on Practical Labs",
      certification: "AWS Solutions Architect Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Modern digital infrastructure runs on the cloud. This curriculum provides a rigorous, hands-on path to master Amazon Web Services (AWS), transforming theoretical cloud concepts into production-grade infrastructure deployment skills. Learn to design, build, secure, and optimize enterprise-grade cloud environments.",
      pillars: [
        {
          title: "Infrastructure Resilience",
          description: "Architect multi-AZ and multi-region high-availability systems with auto-scaling and elastic load balancing.",
        },
        {
          title: "Zero-Trust Cloud Security",
          description: "Enforce strict IAM policies, KMS encryption, VPC security groups, and audit trails using AWS CloudTrail.",
        },
        {
          title: "Serverless & Managed Services",
          description: "Build event-driven serverless backends with AWS Lambda, API Gateway, DynamoDB, and RDS relational databases.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Cloud Fundamentals & IAM",
        skills: ["Cloud Concepts", "Global Infrastructure", "IAM Users & Roles", "Security Policies"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "VPC Networking & Security",
        skills: ["Custom VPCs", "Subnets & Route Tables", "Internet & NAT Gateways", "Security Groups & NACLs"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "Elastic Compute & Storage",
        skills: ["EC2 Instances", "EBS Volumes", "S3 Object Storage", "EFS Shared Storage"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Databases & High Availability",
        skills: ["RDS Multi-AZ", "DynamoDB NoSQL", "Load Balancers (ALB)", "Auto Scaling Groups"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Serverless, Monitoring & Capstone",
        skills: ["AWS Lambda", "API Gateway", "CloudWatch Observability", "Production Capstone"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Enterprise Multi-AZ VPC Architecture",
        description: "Custom VPC layout with isolated public/private subnets, internet gateways, NAT gateways, and routing tables.",
        category: "Cloud Networking",
      },
      {
        title: "Auto-Scaling Compute Cluster with ALB",
        description: "Self-healing compute fleet with Application Load Balancer, target groups, custom launch templates, and dynamic scaling.",
        category: "Compute & Scalability",
      },
      {
        title: "Serverless REST API Backend",
        description: "Serverless architecture utilizing AWS Lambda, Amazon API Gateway, DynamoDB NoSQL database, and Cognito authentication.",
        category: "Serverless Microservices",
      },
      {
        title: "Zero-Trust IAM Policy Matrix",
        description: "Role-based access matrix, cross-account assume-role policies, KMS customer-managed keys, and CloudTrail auditing.",
        category: "Security & Governance",
      },
      {
        title: "Multi-Tier Relational Database Tier",
        description: "Amazon RDS Multi-AZ PostgreSQL deployment with automated snapshot policies and read-replica offloading.",
        category: "Database Infrastructure",
      },
      {
        title: "Secure S3 Storage Vault & CloudFront CDN",
        description: "Encrypted object storage with automated lifecycle transitions, versioning, and CloudFront edge acceleration.",
        category: "Storage & CDN",
      },
    ],
    learningOutcomes: [
      "Understand cloud infrastructure design, AWS global regions, and virtual machine configurations.",
      "Deploy secure virtual networks with custom subnets, internet gateways, and routing tables.",
      "Implement industry-grade identity and access management (IAM) policies for cloud resources.",
      "Design elastic load balancing (ALB/NLB) and auto-scaling architectures.",
      "Configure relational databases (RDS Multi-AZ) and high-throughput NoSQL tables (DynamoDB).",
      "Deploy serverless functions with AWS Lambda and Amazon API Gateway endpoints.",
      "Monitor, log, and diagnose cloud workloads using Amazon CloudWatch and CloudTrail.",
      "Execute automated backup strategies and cross-region disaster recovery setups.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Cloud Concepts & Identity and Access Management (IAM)",
        topics: [
          "Cloud Computing Service Models (IaaS, PaaS, SaaS) and AWS Global Infrastructure",
          "IAM Users, Groups, Policies, Roles, and Instance Profiles",
          "Multi-Factor Authentication (MFA) and Credential Management",
          "AWS CLI Setup, Permissions Boundaries, and Security Best Practices",
        ],
        tools: ["AWS Management Console", "AWS CLI", "AWS IAM", "CloudShell"],
        deliverable: "Hardened AWS Account & Principle of Least Privilege IAM Matrix",
      },
      {
        moduleNumber: 2,
        title: "Virtual Private Cloud (VPC) & Cloud Networking",
        topics: [
          "VPC Architecture: CIDR Blocks, Public & Private Subnets",
          "Internet Gateways, NAT Gateways, and Route Table Configurations",
          "Network Security: Security Groups vs. Network Access Control Lists (NACLs)",
          "VPC Peering, Endpoints (PrivateLink), and Bastion Host Deployment",
        ],
        tools: ["AWS VPC", "Route Tables", "Internet Gateway", "NAT Gateway"],
        deliverable: "Isolated 3-Tier Enterprise Virtual Private Cloud",
      },
      {
        moduleNumber: 3,
        title: "Elastic Compute (EC2) & Cloud Storage (S3, EBS, EFS)",
        topics: [
          "EC2 Instance Types, AMIs, Key Pairs, and User Data Automation Scripts",
          "Elastic Block Store (EBS) Volumes, Snapshots, and Volume Encryption",
          "Amazon S3: Storage Classes, Versioning, Bucket Policies, and Lifecycle Rules",
          "Amazon Elastic File System (EFS) for Shared Linux Network Storage",
        ],
        tools: ["Amazon EC2", "Amazon EBS", "Amazon S3", "Amazon EFS"],
        deliverable: "Scalable Compute Node with Encrypted Block & Object Storage",
      },
      {
        moduleNumber: 4,
        title: "Databases (RDS & DynamoDB) & High Availability Architecture",
        topics: [
          "Amazon RDS: Multi-AZ Deployments, Read Replicas, and Automated Backups",
          "Amazon DynamoDB: Partition Keys, Sort Keys, and Global Secondary Indexes",
          "Elastic Load Balancing (Application Load Balancer & Target Groups)",
          "Auto Scaling Groups, Launch Templates, and Dynamic Scaling Policies",
        ],
        tools: ["Amazon RDS", "DynamoDB", "Application Load Balancer", "Auto Scaling"],
        deliverable: "High-Availability Load-Balanced Web Tier with Multi-AZ Database",
      },
      {
        moduleNumber: 5,
        title: "Serverless (Lambda), Monitoring & Capstone Architecture",
        topics: [
          "AWS Lambda Event-Driven Serverless Execution and IAM Triggers",
          "Amazon API Gateway REST APIs and Application Integration",
          "Observability with Amazon CloudWatch Alarms, Logs, and Metrics",
          "Comprehensive Capstone Project: End-to-End Enterprise Cloud Deployment",
        ],
        tools: ["AWS Lambda", "Amazon API Gateway", "CloudWatch", "Route 53"],
        deliverable: "Production-Ready Scalable Cloud Application Architecture",
      },
    ],
    toolsAndTechnologies: [
      { name: "AWS EC2", category: "Compute", description: "Scalable compute instances" },
      { name: "AWS S3", category: "Storage", description: "Object storage with lifecycle rules" },
      { name: "AWS VPC", category: "Networking", description: "Isolated virtual cloud network" },
      { name: "AWS IAM", category: "Security", description: "Identity & access management" },
      { name: "AWS Lambda", category: "Serverless", description: "Event-driven serverless compute" },
      { name: "AWS RDS", category: "Databases", description: "Managed relational database engine" },
      { name: "DynamoDB", category: "Databases", description: "NoSQL key-value store" },
      { name: "Auto Scaling", category: "Scalability", description: "Automatic capacity management" },
      { name: "Route 53", category: "Networking", description: "Scalable cloud DNS routing" },
      { name: "CloudWatch", category: "Observability", description: "Metrics, logs, and alarms" },
    ],
    industryProjects: [
      {
        title: "Enterprise Multi-Tier E-Commerce Cloud Platform",
        description: "Architect and launch a 3-tier layout with public web proxy, auto-scaled application cluster, and private multi-AZ RDS database.",
        deliverables: [
          "Multi-tier custom VPC layout",
          "Application Load Balancer with SSL termination",
          "Multi-AZ PostgreSQL RDS with automated snapshot policies",
        ],
        techStack: ["AWS VPC", "EC2", "ALB", "RDS", "Route 53"],
      },
      {
        title: "Serverless Event-Driven Processing Pipeline",
        description: "Build an automated pipeline where files uploaded to S3 trigger Lambda workers, recording metadata in DynamoDB.",
        deliverables: [
          "S3 event notification integration",
          "Lambda processing worker functions",
          "DynamoDB indexing and CloudWatch alerting",
        ],
        techStack: ["AWS S3", "AWS Lambda", "API Gateway", "DynamoDB"],
      },
    ],
    careerPaths: [
      {
        role: "AWS Cloud Engineer",
        demand: "Very High",
        salaryRange: "₹6 - 18 LPA",
        description: "Provision, manage, and optimize scalable enterprise cloud resources on AWS.",
      },
      {
        role: "Cloud Solutions Architect",
        demand: "High",
        salaryRange: "₹12 - 28 LPA",
        description: "Design resilient, cost-effective, and secure cloud system architectures.",
      },
      {
        role: "Cloud Operations Specialist (SysOps)",
        demand: "Very High",
        salaryRange: "₹6 - 16 LPA",
        description: "Maintain cloud health, observability, backup schedules, and cost optimization.",
      },
      {
        role: "Cloud Security Associate",
        demand: "High",
        salaryRange: "₹8 - 20 LPA",
        description: "Enforce cloud security baselines, IAM policies, and encryption compliance.",
      },
    ],
    brochure: {
      title: "Cloud Computing Official Curriculum Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_Cloud_Brochure.pdf",
      previewPath: "/brochures/aws-cloud/cloud-v1.pdf",
      downloadPath: "/brochures/aws-cloud.pdf",
      size: "2.1 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module Cloud Architecture Syllabus",
        "Multi-Tier VPC & High-Availability Blueprints",
        "Hands-On AWS Practical Labs & Capstone Projects",
        "AWS Solutions Architect Certification Mapping",
      ],
    },
    seo: {
      title: "AWS Cloud Computing Training Program | TechDenLab",
      description: "Master AWS Cloud Architecture, EC2, S3, VPC, IAM, Serverless Lambda, RDS, and CloudFormation through hands-on enterprise labs.",
      keywords: ["AWS training", "AWS Cloud Computing course", "Cloud Architecture", "AWS Solutions Architect", "TechDenLab Cloud"],
    },
    relatedDomainSlugs: ["devops", "cyber-security", "computer-networking"],
  },

  // 2. DevOps Engineering
  {
    slug: "devops",
    aliases: ["devops-engineering", "devops-training"],
    title: "DevOps Engineering",
    shortTitle: "DevOps",
    badge: "Industry-Oriented Training Program",
    tagline: "Master CI/CD Pipelines, Docker Containerization, Kubernetes Orchestration, Terraform IaC, GitOps, and Cloud Automation.",
    description: "Bridge the gap between development and operations. Automate infrastructure, compile enterprise deployment pipelines, and run self-healing containers at production scale.",
    iconName: "GitBranch",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World CI/CD Pipelines",
      labsCount: "Hands-on Container Labs",
      certification: "CKA & Terraform Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Modern software companies deliver features continuously without downtime. DevOps is the backbone of high-velocity software engineering. This training program teaches you the exact tools and architectural workflows used by senior DevOps engineers — from container orchestration with Kubernetes to declarative GitOps with ArgoCD.",
      pillars: [
        {
          title: "Continuous Integration & Delivery",
          description: "Build automated, multi-stage CI/CD pipelines with automated testing, linting, and Docker image publishing.",
        },
        {
          title: "Kubernetes Container Orchestration",
          description: "Deploy and manage resilient microservices clusters with Ingress, TLS, Helm package management, and auto-scaling.",
        },
        {
          title: "Infrastructure as Code & GitOps",
          description: "Automate entire cloud environments with Terraform and enforce declarative continuous deployment with ArgoCD.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Linux, Scripting & Git",
        skills: ["Linux Administration", "Bash Automation", "Git Workflows", "Branching Strategies"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Docker Containerization",
        skills: ["Dockerfiles", "Multi-stage Builds", "Docker Compose", "Container Networking"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "CI/CD with Jenkins & Actions",
        skills: ["Jenkinsfiles", "Pipeline Stages", "GitHub Actions", "Quality Gates (SonarQube)"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Kubernetes Cluster Management",
        skills: ["Pods & Deployments", "Services & Ingress", "Helm Package Manager", "ConfigMaps & Secrets"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Terraform, GitOps & Monitoring",
        skills: ["Terraform IaC", "ArgoCD GitOps", "Prometheus & Grafana", "Capstone Pipeline"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Production Automated CI/CD Pipeline",
        description: "Jenkins and GitHub Actions automated pipeline executing linting, unit tests, Docker packaging, and image registry publishing.",
        category: "CI/CD Automation",
      },
      {
        title: "Multi-Node Production Kubernetes Cluster",
        description: "Highly available Kubernetes cluster configured with NGINX Ingress Controller, cert-manager TLS, and Pod Autoscaling.",
        category: "Container Orchestration",
      },
      {
        title: "Declarative Infrastructure as Code (Terraform)",
        description: "Modular, multi-environment AWS/Cloud infrastructure provisioner using Terraform remote state and DynamoDB locks.",
        category: "Infrastructure as Code",
      },
      {
        title: "GitOps Deployment Platform with ArgoCD",
        description: "Zero-drift Kubernetes deployment framework syncing application state directly from GitHub repositories.",
        category: "GitOps Continuous Delivery",
      },
      {
        title: "Enterprise Observability & Alerting Stack",
        description: "Comprehensive Prometheus, Grafana, and Alertmanager monitoring dashboard tracking container metrics and error rates.",
        category: "Observability & SRE",
      },
      {
        title: "Automated DevSecOps Pipeline with Security Gates",
        description: "Static code analysis (SonarQube) and container vulnerability scanning (Trivy) integrated into automated release gates.",
        category: "DevSecOps Security",
      },
    ],
    learningOutcomes: [
      "Containerize applications and configure microservices architectures with Docker.",
      "Orchestrate application scaling and deployments using Kubernetes clusters.",
      "Write declarative Infrastructure as Code using HashiCorp Terraform.",
      "Build modern automated CI/CD pipelines for continuous integration and delivery.",
      "Implement GitOps workflows using ArgoCD for declarative deployment synchronization.",
      "Set up full-stack observability with Prometheus, Grafana, and Alertmanager.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Linux Administration, Shell Scripting & Git Fundamentals",
        topics: [
          "Linux File System Hierarchy, User Permissions, and Process Management",
          "Bash Shell Scripting, Cron Jobs, and Task Automation",
          "Git Version Control: Branching, Merging, Rebasing, and GitHub Workflows",
          "SSH Key Management, Remote Server Access, and Security Hardening",
        ],
        tools: ["Linux / Ubuntu", "Bash", "Git", "GitHub"],
        deliverable: "Automated Server Health Check & Backup Bash Script",
      },
      {
        moduleNumber: 2,
        title: "Docker Mastery & Enterprise Containerization",
        topics: [
          "Docker Architecture, Container Lifecycle, and Docker Daemon",
          "Writing Production Dockerfiles, Multi-Stage Builds, and Layer Caching",
          "Docker Networking (Bridge, Host, Overlay) and Persistent Volumes",
          "Multi-Container Orchestration using Docker Compose",
        ],
        tools: ["Docker Engine", "Docker Compose", "Docker Hub / ECR"],
        deliverable: "Containerized Multi-Tier Web Application Suite",
      },
      {
        moduleNumber: 3,
        title: "Continuous Integration with Jenkins & GitHub Actions",
        topics: [
          "Jenkins Distributed Architecture: Controller-Agent Configurations",
          "Declarative Jenkinsfiles, Pipeline Stages, and Parallel Execution",
          "GitHub Actions Workflows, Secrets, and Matrix Builds",
          "Automated Code Quality Gates with SonarQube and Unit Test Integration",
        ],
        tools: ["Jenkins", "GitHub Actions", "SonarQube"],
        deliverable: "Multi-Branch Automated CI Pipeline with Quality Gates",
      },
      {
        moduleNumber: 4,
        title: "Kubernetes Cluster Architecture & Orchestration",
        topics: [
          "Control Plane Components, Worker Nodes, and kubectl CLI",
          "Pods, Deployments, ReplicaSets, and Rolling Update Strategies",
          "Services (ClusterIP, NodePort, LoadBalancer) and CoreDNS Networking",
          "Ingress Controllers, Helm Charts, ConfigMaps, and Persistent Storage",
        ],
        tools: ["Kubernetes", "kubectl", "Helm", "NGINX Ingress"],
        deliverable: "Production Kubernetes Microservices Cluster Deployment",
      },
      {
        moduleNumber: 5,
        title: "Infrastructure as Code (Terraform), GitOps (ArgoCD) & Monitoring",
        topics: [
          "Terraform Architecture, Providers, Resources, Variables, and Remote State",
          "GitOps Principles and Continuous Delivery with ArgoCD",
          "Prometheus Metrics Scraping, Grafana Dashboards, and Alertmanager",
          "Comprehensive Capstone: Production End-to-End DevOps Pipeline",
        ],
        tools: ["Terraform", "ArgoCD", "Prometheus", "Grafana"],
        deliverable: "End-to-End Automated GitOps Infrastructure & Monitoring Platform",
      },
    ],
    toolsAndTechnologies: [
      { name: "Docker", category: "Containers", description: "Application containerization" },
      { name: "Kubernetes", category: "Orchestration", description: "Container cluster management" },
      { name: "Terraform", category: "IaC", description: "Infrastructure as code" },
      { name: "Jenkins", category: "CI/CD", description: "Continuous integration automation" },
      { name: "GitHub Actions", category: "CI/CD", description: "Cloud workflow automation" },
      { name: "ArgoCD", category: "GitOps", description: "Declarative GitOps deployment" },
      { name: "Ansible", category: "Configuration", description: "Automated server provisioning" },
      { name: "Prometheus", category: "Monitoring", description: "Systems metrics collection" },
      { name: "Grafana", category: "Observability", description: "Interactive metrics visualization" },
      { name: "Helm", category: "Package Manager", description: "Kubernetes application manager" },
    ],
    industryProjects: [
      {
        title: "Zero-Downtime Microservices GitOps Deployment Platform",
        description: "Build an end-to-end GitOps pipeline where code pushed to GitHub triggers automated testing, container packaging, and ArgoCD cluster synchronization.",
        deliverables: [
          "GitHub Actions CI pipeline for multi-service builds",
          "Helm charts for Kubernetes application packaging",
          "ArgoCD declarative synchronization on cluster",
        ],
        techStack: ["Kubernetes", "Docker", "GitHub Actions", "ArgoCD", "Helm"],
      },
      {
        title: "Automated Multi-Environment Cloud Infrastructure with Terraform",
        description: "Architect and provision a resilient cloud infrastructure with VPC, compute cluster, and storage automated via modular Terraform code.",
        deliverables: [
          "Reusable Terraform modules for staging and production",
          "Remote backend state locking configuration",
          "Automated infrastructure provisioning pipeline",
        ],
        techStack: ["Terraform", "AWS", "Docker", "Linux"],
      },
    ],
    careerPaths: [
      {
        role: "DevOps Engineer",
        demand: "Extremely High",
        salaryRange: "₹8 - 22 LPA",
        description: "Build and maintain automated CI/CD pipelines, container clusters, and cloud workflows.",
      },
      {
        role: "Site Reliability Engineer (SRE)",
        demand: "Very High",
        salaryRange: "₹12 - 28 LPA",
        description: "Ensure high availability, latency reduction, observability, and incident automation.",
      },
      {
        role: "Platform / Infrastructure Engineer",
        demand: "Very High",
        salaryRange: "₹10 - 26 LPA",
        description: "Design developer platforms, internal Kubernetes clusters, and IaC foundations.",
      },
      {
        role: "Cloud Automation Engineer",
        demand: "High",
        salaryRange: "₹8 - 20 LPA",
        description: "Automate cloud deployment routines, infrastructure scripts, and testing.",
      },
    ],
    brochure: {
      title: "DevOps Official Curriculum Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_Devops_Brochure.pdf",
      previewPath: "/brochures/devops/devops-v1.pdf",
      downloadPath: "/brochures/devops.pdf",
      size: "2.2 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module DevOps & GitOps Syllabus",
        "Docker & Kubernetes Production Cluster Blueprints",
        "Terraform Infrastructure as Code & CI/CD Pipelines",
        "CKA & HashiCorp Certification Mapping",
      ],
    },
    seo: {
      title: "DevOps Engineering Training Program | TechDenLab",
      description: "Industry-oriented DevOps training with Kubernetes, Docker, Terraform, Jenkins, GitOps, Prometheus, and real-world microservices projects.",
      keywords: ["DevOps training", "Kubernetes course", "Docker CI/CD", "Terraform course", "GitOps ArgoCD", "TechDenLab DevOps"],
    },
    relatedDomainSlugs: ["aws-cloud", "cyber-security", "operating-systems"],
  },

  // 3. Cyber Security
  {
    slug: "cyber-security",
    aliases: ["cybersec", "cybersecurity", "security"],
    title: "Cyber Security & SOC Operations",
    shortTitle: "Cyber Security",
    badge: "Industry-Oriented Training Program",
    tagline: "Master Threat Hunting, SIEM Security Operations, Incident Response, Network Defense, and Enterprise Vulnerability Assessment.",
    description: "Defend digital spaces against malicious threat actors. Learn proactive threat hunting, security operations center (SOC) workflows, and system hardening.",
    iconName: "ShieldAlert",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World Security Labs",
      labsCount: "Hands-on SOC Labs",
      certification: "Security+ & SOC Analyst Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "With cyber attacks growing in frequency and sophistication, organizations urgently require skilled defensive security practitioners. This curriculum trains you to analyze network packets, configure enterprise SIEM consoles, detect active intrusions, contain ransomware breaches, and execute standardized incident response playbooks.",
      pillars: [
        {
          title: "SOC Operations & SIEM",
          description: "Ingest and analyze event logs using Splunk and Wazuh to identify unauthorized lateral movement and anomalies.",
        },
        {
          title: "Network Defense & Intrusion Detection",
          description: "Deploy firewalls, Snort/Suricata IDS/IPS, and deep packet inspection using Wireshark to isolate attacks.",
        },
        {
          title: "Vulnerability Management & Incident Response",
          description: "Perform vulnerability audits (Nessus/OpenVAS) and execute real-time containment playbooks against malware breaches.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Security Fundamentals & Hardening",
        skills: ["CIA Triad", "Threat Vectors", "Cryptography", "OS Hardening"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Network Security & Firewalls",
        skills: ["Wireshark Packet Analysis", "Snort IDS/IPS", "Firewall Rules", "DMZ Architecture"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "SIEM & SOC Monitoring",
        skills: ["Splunk Deployment", "Wazuh EDR", "Log Normalization", "Rule Tuning & Alerts"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Vulnerability Assessment & Web Security",
        skills: ["Nessus Scanning", "OWASP Top 10", "Burp Suite", "Remediation Reporting"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Incident Response & SOC Capstone",
        skills: ["MITRE ATT&CK", "Ransomware Containment", "IOC Extraction", "Live SOC Simulation"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Enterprise SIEM Monitoring Dashboard (Splunk / Wazuh)",
        description: "Centralized log ingestion pipeline aggregating Windows Event Logs, Syslog, firewall events, and automated correlation rules.",
        category: "Security Operations",
      },
      {
        title: "Automated Network Intrusion Detection System (Snort)",
        description: "Live signature and anomaly-based intrusion detection engine alerting on port scans, brute-force attempts, and malware command-and-control.",
        category: "Network Defense",
      },
      {
        title: "Enterprise Ransomware Incident Response Playbook",
        description: "Step-by-step containment, volatile memory isolation, root cause discovery, and remediation workflow tested against live simulated attacks.",
        category: "Incident Response",
      },
      {
        title: "Vulnerability Assessment & Hardening Framework",
        description: "Full-network vulnerability scanning using Nessus and OpenVAS with automated risk scoring and system remediation scripts.",
        category: "Vulnerability Management",
      },
      {
        title: "Zero-Trust Network Perimeter & Firewall Matrix",
        description: "Configured stateful packet inspection, DMZ segmentation, and access control lists preventing unauthorized lateral movement.",
        category: "Perimeter Security",
      },
      {
        title: "Malware Traffic & C2 Communication Analysis Lab",
        description: "Packet capture investigation dissecting malicious payload beacons, DNS tunneling, and data exfiltration patterns.",
        category: "Threat Hunting",
      },
    ],
    learningOutcomes: [
      "Configure Security Information and Event Management (SIEM) consoles (Splunk and Wazuh).",
      "Analyze event logs to identify, block, and report active network breaches.",
      "Execute incident response playbooks for rapid threat isolation and containment.",
      "Perform vulnerability assessments on enterprise environments using industry tools.",
      "Conduct deep packet inspection and protocol analysis using Wireshark.",
      "Map adversary techniques directly to the MITRE ATT&CK framework.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Information Security Fundamentals & Threat Landscape",
        topics: [
          "CIA Triad, Defense in Depth, and Zero-Trust Architecture",
          "Threat Actor Profiles, Cyber Kill Chain, and Attack Vectors",
          "Symmetric & Asymmetric Cryptography, Hashing, and PKI Certificates",
          "Operating System Hardening (Windows Event Logs & Linux Auth Logs)",
        ],
        tools: ["Linux CLI", "Windows Security", "OpenSSL"],
        deliverable: "OS Hardening Audit & Security Baseline Checklist",
      },
      {
        moduleNumber: 2,
        title: "Network Security, Firewalls & Packet Analysis",
        topics: [
          "Network Security Protocols (IPsec, TLS, SSH, DNSSEC)",
          "Deep Packet Inspection and Protocol Dissection with Wireshark",
          "Configuring Stateful Firewalls, DMZs, and Access Control Lists",
          "Intrusion Detection & Prevention Systems (Snort, Suricata, Zeek)",
        ],
        tools: ["Wireshark", "Snort", "Suricata", "pfSense"],
        deliverable: "Wireshark Packet Analysis & Intrusion Detection Lab",
      },
      {
        moduleNumber: 3,
        title: "Security Operations Center (SOC) Architecture & SIEM",
        topics: [
          "SOC Roles (Tier 1, 2, 3 Analysts) and Incident Escalation Workflows",
          "SIEM Architecture: Log Ingestion, Parsers, Indexes, and Normalization",
          "Splunk Enterprise Deployment: Search Processing Language (SPL) & Dashboards",
          "Wazuh Open-Source EDR & SIEM: Agent Deployment and File Integrity Monitoring",
        ],
        tools: ["Splunk Enterprise", "Wazuh SIEM", "Sysmon"],
        deliverable: "Live Enterprise SIEM Dashboard with Custom Alerts",
      },
      {
        moduleNumber: 4,
        title: "Vulnerability Assessment & Web Application Security",
        topics: [
          "Vulnerability Scanning Lifecycle using Nessus and OpenVAS",
          "Common Vulnerabilities and Exposures (CVE) and CVSS Scoring",
          "OWASP Top 10 Web Vulnerabilities: SQLi, XSS, CSRF, IDOR, SSRF",
          "Burp Suite: Intercepting Proxies and Security Verification",
        ],
        tools: ["Nessus", "OpenVAS", "Burp Suite", "Nmap"],
        deliverable: "Enterprise Vulnerability Assessment & Remediation Report",
      },
      {
        moduleNumber: 5,
        title: "Threat Hunting, Incident Response & Live SOC Capstone",
        topics: [
          "MITRE ATT&CK Matrix: Tactics, Techniques, and Procedures (TTPs)",
          "Indicators of Compromise (IOCs) vs. Indicators of Attack (IOAs)",
          "NIST / SANS Incident Response Lifecycle (Preparation to Lessons Learned)",
          "Capstone: Live Simulated Enterprise Security Breach Investigation",
        ],
        tools: ["Splunk", "Wazuh", "Wireshark", "MITRE ATT&CK"],
        deliverable: "Full Incident Response Technical Investigation Case Study",
      },
    ],
    toolsAndTechnologies: [
      { name: "Splunk", category: "SIEM", description: "Enterprise log aggregation & SPL search" },
      { name: "Wazuh", category: "EDR / SIEM", description: "Endpoint detection and response" },
      { name: "Wireshark", category: "Packet Inspection", description: "Network protocol packet analysis" },
      { name: "Snort", category: "IDS / IPS", description: "Rule-based network intrusion detection" },
      { name: "Nessus", category: "Vulnerability Scanning", description: "Vulnerability scanner" },
      { name: "Burp Suite", category: "Web Security", description: "Web security testing & proxy" },
      { name: "Nmap", category: "Reconnaissance", description: "Network port scanner and discovery" },
      { name: "Sysmon", category: "Endpoint Telemetry", description: "Windows advanced event monitor" },
      { name: "MITRE ATT&CK", category: "Framework", description: "Adversary tactics and techniques matrix" },
      { name: "Suricata", category: "IDS / IPS", description: "Network threat detection engine" },
    ],
    industryProjects: [
      {
        title: "Enterprise SOC SIEM Log Ingestion & Threat Hunting Lab",
        description: "Deploy a distributed Splunk and Wazuh environment collecting logs from multiple servers, creating custom correlation rules to trigger alerts on unauthorized logins.",
        deliverables: [
          "Configured Sysmon and Windows log forwarding",
          "Custom SPL queries identifying suspicious lateral movement",
          "SOC Analyst triage dashboard with real-time severity scoring",
        ],
        techStack: ["Splunk", "Wazuh", "Sysmon", "Windows Server", "Linux"],
      },
      {
        title: "Live Ransomware Incident Response & Containment",
        description: "Respond to a live simulated ransomware outbreak across an enterprise environment, isolating infected endpoints, analyzing packet traffic, and extracting IOCs.",
        deliverables: [
          "Threat isolation and containment execution",
          "Extracted hash values, C2 IP addresses, and registry artifacts",
          "Comprehensive executive incident report with timeline reconstruction",
        ],
        techStack: ["Wireshark", "Sysinternals", "Splunk", "Snort"],
      },
    ],
    careerPaths: [
      {
        role: "SOC Analyst (L1 / L2)",
        demand: "Extremely High",
        salaryRange: "₹5 - 14 LPA",
        description: "Monitor SIEM consoles, triage security alerts, analyze anomalies, and escalate threats.",
      },
      {
        role: "Cyber Security Engineer",
        demand: "Very High",
        salaryRange: "₹8 - 20 LPA",
        description: "Implement and maintain security controls, firewalls, EDR agents, and SIEM infrastructure.",
      },
      {
        role: "Incident Responder",
        demand: "High",
        salaryRange: "₹9 - 22 LPA",
        description: "Lead rapid containment, forensic investigation, and remediation during active cyber breaches.",
      },
      {
        role: "Vulnerability Analyst",
        demand: "High",
        salaryRange: "₹6 - 15 LPA",
        description: "Scan, identify, and coordinate the patching of security flaws across networks and systems.",
      },
    ],
    brochure: {
      title: "CyberSecurity & Ethical Hacking Official Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_CyberSecurity_Brochure.pdf",
      previewPath: "/brochures/cyber-security/cyber-v1.pdf",
      downloadPath: "/brochures/cyber-security.pdf",
      size: "2.2 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module SOC & Cyber Defense Syllabus",
        "Hands-On Splunk & Wazuh SIEM Lab Exercises",
        "MITRE ATT&CK & Real Incident Response Case Studies",
        "CompTIA Security+ & SOC Analyst Career Mapping",
      ],
    },
    seo: {
      title: "Cyber Security Training Program | TechDenLab",
      description: "Industry-oriented Cyber Security training with Splunk SIEM, Wazuh, Wireshark, Threat Hunting, SOC Operations, and Incident Response.",
      keywords: ["Cyber Security course", "SOC Analyst training", "Splunk training", "Incident Response course", "Ethical Hacking", "TechDenLab Security"],
    },
    relatedDomainSlugs: ["digital-forensics", "computer-networking", "aws-cloud"],
  },

  // 4. Digital Forensics
  {
    slug: "digital-forensics",
    aliases: ["forensics", "dfir"],
    title: "Digital Forensics & Investigation",
    shortTitle: "Digital Forensics",
    badge: "Industry-Oriented Training Program",
    tagline: "Master Evidence Acquisition, Volatile Memory Analysis, Disk Forensics, Registry Artifact Reconstruction, and Chain of Custody.",
    description: "Recover, analyze, and preserve digital evidence. Extract volatile memory, dissect hard disks, and compile forensic timelines for investigations.",
    iconName: "HardDrive",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real Forensic Case Studies",
      labsCount: "Hands-on Artifact Labs",
      certification: "CHFI Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "When a cyber crime or data breach occurs, digital forensic investigators uncover how the attack happened, what was stolen, and who was responsible. This curriculum teaches you court-admissible evidence preservation, RAM analysis using the Volatility framework, deep disk artifact parsing (NTFS, EXT4), browser forensics, and timeline reconstruction.",
      pillars: [
        {
          title: "Forensic Evidence Acquisition",
          description: "Preserve digital evidence without alteration using write blockers, bit-stream imaging (RAW/E01), and cryptographic hashing.",
        },
        {
          title: "Volatile Memory (RAM) Analysis",
          description: "Analyze live memory dumps to identify injected DLLs, hidden processes, unencrypted passwords, and active network connections.",
        },
        {
          title: "Operating System Artifact Forensics",
          description: "Reconstruct user activities via Windows Registry, Prefetch files, LNK shortcuts, Shellbags, and event logs.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Forensics Fundamentals & Law",
        skills: ["Chain of Custody", "Evidence Seizure", "File Systems (NTFS/EXT4)", "Hashing Validation"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Disk Imaging & Acquisition",
        skills: ["FTK Imager", "Bit-stream Imaging (E01/RAW)", "Write Blockers", "File Carving"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "Windows OS Artifact Analysis",
        skills: ["Registry Analysis", "Prefetch & Shimcache", "LNK & Shellbags", "Event Log Forensics"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Volatile Memory (RAM) Forensics",
        skills: ["Volatility Framework", "Injected Process Detection", "Malware Extraction", "Network Sockets"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Browser, Network & Capstone",
        skills: ["Browser SQLite Forensics", "Email Forensics", "Timeline Reconstruction", "Court-Ready Report"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Bit-by-Bit Forensic Imaging & Verification Pipeline",
        description: "Hardware and software write-blocked disk imaging environment generating validated E01 and DD image containers.",
        category: "Evidence Acquisition",
      },
      {
        title: "Volatile RAM Malware Extraction Lab (Volatility)",
        description: "Memory capture analysis workflow uncovering injected DLLs, rootkits, orphaned processes, and memory-resident malware.",
        category: "Memory Forensics",
      },
      {
        title: "Windows Registry & Execution Artifact Reconstructor",
        description: "Automated parsing pipeline extracting evidence from SAM, SYSTEM, NTUSER.DAT, Prefetch, and Shimcache.",
        category: "Artifact Analysis",
      },
      {
        title: "Web Browser & Email Forensic Timeline Parser",
        description: "Reconstruction of suspect web browsing histories, cached downloads, cookies, and email header forensic traces.",
        category: "Timeline Analysis",
      },
      {
        title: "Anti-Forensics & Data Recovery Framework",
        description: "File carving methodology recovering fragmented and deleted files from unallocated space across corrupted file systems.",
        category: "Data Recovery",
      },
      {
        title: "Comprehensive Legal Chain-of-Custody & Expert Report",
        description: "Complete, standardized, court-ready digital forensic investigation documentation of a multi-system corporate compromise.",
        category: "Forensic Reporting",
      },
    ],
    learningOutcomes: [
      "Ensure chain of custody during evidence acquisition.",
      "Analyze volatile memory captures for malicious running processes using Volatility.",
      "Extract and reconstruct deleted registry data, Prefetch, and directory artifacts.",
      "Compile comprehensive, court-admissible forensic reports for compliance and legal review.",
      "Acquire forensically sound bit-stream disk images using FTK Imager.",
      "Reconstruct comprehensive digital timelines across compromised endpoints.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Digital Forensics Principles, Law & Chain of Custody",
        topics: [
          "Digital Evidence Types, Locard's Exchange Principle, and Legal Admissibility",
          "Chain of Custody Documentation, Evidence Seizure, and Handling Standards",
          "File System Fundamentals: Sectors, Clusters, MBR, GPT, and NTFS Internals",
          "Cryptographic Hashing (MD5, SHA-256) for Integrity Validation",
        ],
        tools: ["FTK Imager", "Hex Editors", "HashCalc"],
        deliverable: "Standard Operating Procedure (SOP) & Evidence Custody Log",
      },
      {
        moduleNumber: 2,
        title: "Forensic Acquisition & Disk Imaging",
        topics: [
          "Live vs. Dead System Acquisition Techniques and Write Blocking",
          "Creating Raw (DD) and Expert Witness (E01) Image Formats",
          "File Carving and Partition Recovery from Unallocated Space",
          "Automated Forensic Suite Analysis with Autopsy",
        ],
        tools: ["FTK Imager", "Autopsy", "Guymager"],
        deliverable: "Validated Forensic Disk Image Acquisition Suite",
      },
      {
        moduleNumber: 3,
        title: "Windows OS Artifact Analysis & Registry Forensics",
        topics: [
          "Windows Registry Hives (SAM, SYSTEM, SOFTWARE, NTUSER.DAT)",
          "Evidence of Program Execution (Prefetch, Shimcache, Amcache, UserAssist)",
          "File Activity & Deletion (Recycle Bin $I/$R files, LNK shortcuts, Shellbags)",
          "Windows Event Log Forensics (Security, System, PowerShell, RDP logins)",
        ],
        tools: ["RegRipper", "Eric Zimmerman Tools", "Event Log Explorer"],
        deliverable: "Windows Artifact Timeline & User Execution Audit",
      },
      {
        moduleNumber: 4,
        title: "Volatile Memory (RAM) Forensics with Volatility",
        topics: [
          "RAM Capture Techniques (DumpIt, WinPmem, FTK Imager)",
          "Volatility 3 Architecture, Profiles, and Symbol Tables",
          "Process Listing, DLL Injection Detection (malfind), and Network Sockets",
          "Extracting Passwords, Injected Code, and Encryption Keys from Memory",
        ],
        tools: ["Volatility 3", "DumpIt", "Process Hacker"],
        deliverable: "Memory Dump Malware Hunting & Extraction Case",
      },
      {
        moduleNumber: 5,
        title: "Browser, Email Forensics & Comprehensive Investigation Capstone",
        topics: [
          "Web Browser Forensics (Chrome, Firefox SQLite Database parsing)",
          "Email Header Forensics, Phishing Investigation, and Attachment Extraction",
          "Correlating Artifacts to Build a Chronological Attack Timeline",
          "Writing the Formal Expert Forensic Investigation Report",
        ],
        tools: ["Autopsy", "Volatility", "DB Browser for SQLite", "Wireshark"],
        deliverable: "Court-Ready Comprehensive Forensic Investigation Report",
      },
    ],
    toolsAndTechnologies: [
      { name: "Autopsy", category: "Forensic Suite", description: "Open-source digital forensics platform" },
      { name: "FTK Imager", category: "Acquisition", description: "Forensic imaging and preview tool" },
      { name: "Volatility 3", category: "Memory Forensics", description: "Memory extraction and analysis framework" },
      { name: "RegRipper", category: "Registry", description: "Windows registry hive extraction" },
      { name: "Eric Zimmerman Tools", category: "Artifacts", description: "Windows artifact command line parsers" },
      { name: "Wireshark", category: "Network", description: "Packet inspection for network forensics" },
      { name: "DB Browser SQLite", category: "Data Parsing", description: "Editor for browser SQLite databases" },
      { name: "HashCalc", category: "Verification", description: "Cryptographic hash verification tool" },
    ],
    industryProjects: [
      {
        title: "Corporate Data Espionage Memory & Disk Forensic Case",
        description: "Investigate an insider threat case where proprietary blueprints were exfiltrated, analyzing USB insertion history via registry artifacts and memory captures.",
        deliverables: [
          "USB drive serial number and mounting timestamp extraction",
          "Prefetch and Shellbags reconstruction of accessed directories",
          "Formal investigative case file with hash-verified evidence",
        ],
        techStack: ["Autopsy", "RegRipper", "FTK Imager", "Eric Zimmerman Tools"],
      },
      {
        title: "Ransomware Patient Zero Identification & Timeline Audit",
        description: "Dissect a compromised server disk image and volatile RAM to determine how ransomware entered the network, tracing execution artifacts.",
        deliverables: [
          "Volatility analysis identifying injected process",
          "Carved ransomware dropped executable metadata",
          "Comprehensive timeline from initial click to file encryption",
        ],
        techStack: ["Volatility 3", "Autopsy", "Event Log Explorer"],
      },
    ],
    careerPaths: [
      {
        role: "Digital Forensics Analyst",
        demand: "Very High",
        salaryRange: "₹6 - 16 LPA",
        description: "Extract, preserve, and analyze digital evidence from computers and servers.",
      },
      {
        role: "DFIR Specialist",
        demand: "High",
        salaryRange: "₹10 - 24 LPA",
        description: "Perform rapid memory and disk triage during active enterprise breaches.",
      },
      {
        role: "Cyber Crime Investigator",
        demand: "High",
        salaryRange: "₹7 - 18 LPA",
        description: "Assist law enforcement and corporate legal teams in investigating cyber fraud.",
      },
      {
        role: "Forensic Consultant",
        demand: "High",
        salaryRange: "₹9 - 22 LPA",
        description: "Provide independent expert forensic examination and technical witness reporting.",
      },
    ],
    brochure: {
      title: "Digital Forensics & Investigation Official Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_DigitalForensics_Brochure.pdf",
      previewPath: "/brochures/digital-forensics/forensics-v1.pdf",
      downloadPath: "/brochures/digital-forensics.pdf",
      size: "2.3 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module Digital Forensics Syllabus",
        "Volatility 3 RAM Analysis & Artifact Parsing Labs",
        "Court-Admissible Evidence Standards & Chain of Custody",
        "CHFI & DFIR Career Pathways Blueprint",
      ],
    },
    seo: {
      title: "Digital Forensics Training Program | TechDenLab",
      description: "Master Digital Forensics, Volatility RAM analysis, FTK Imager, Windows Artifacts, and Incident Response with hands-on labs and expert mentorship.",
      keywords: ["Digital Forensics course", "DFIR training", "Memory Forensics Volatility", "FTK Imager course", "TechDenLab Forensics"],
    },
    relatedDomainSlugs: ["cyber-security", "operating-systems", "computer-networking"],
  },

  // 5. Artificial Intelligence & Machine Learning (AI/ML)
  {
    slug: "artificial-intelligence",
    aliases: ["ai-ml", "aiml", "machine-learning", "ai"],
    title: "AI & Machine Learning",
    shortTitle: "AI & ML",
    badge: "Industry-Oriented Training Program",
    tagline: "Master Machine Learning Algorithms, Deep Neural Networks, NLP, Computer Vision, LLM Applications, and MLOps Pipelines.",
    description: "Dive into machine learning, automated pipelines, and critical security frameworks for artificial intelligence models.",
    iconName: "Brain",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World AI Projects",
      labsCount: "Hands-on Model Labs",
      certification: "TensorFlow & AWS ML Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Artificial Intelligence and Machine Learning are revolutionizing every industry. This program provides an intensive, mathematically grounded, and production-oriented learning path. You will progress from foundational statistical data manipulation in Python to building deep learning vision classifiers, fine-tuning Large Language Models (LLMs), and deploying automated MLOps serving pipelines.",
      pillars: [
        {
          title: "Statistical & Supervised ML",
          description: "Master regression, classification, clustering, ensemble models (XGBoost, Random Forests), and feature engineering.",
        },
        {
          title: "Deep Learning & Neural Architectures",
          description: "Build, train, and optimize deep neural networks, CNNs for computer vision, and Transformer architectures using PyTorch.",
        },
        {
          title: "Generative AI & MLOps Deployment",
          description: "Build Retrieval-Augmented Generation (RAG) applications and deploy scalable inference microservices using FastAPI and MLflow.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Python, NumPy & Data Science",
        skills: ["Python for AI", "NumPy Vectorization", "Pandas DataFrames", "Exploratory Data Analysis"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Supervised & Unsupervised ML",
        skills: ["Linear & Logistic Regression", "Decision Trees & XGBoost", "K-Means Clustering", "PCA"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "Deep Learning with PyTorch",
        skills: ["Neural Networks", "Backpropagation", "CNNs (Computer Vision)", "Transfer Learning"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "NLP, Transformers & GenAI",
        skills: ["Hugging Face", "BERT & LLMs", "RAG & Vector DBs", "LangChain Workflows"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "MLOps, Deployment & Capstone",
        skills: ["FastAPI Serving", "Docker Packaging", "MLflow Tracking", "Autonomous AI Capstone"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "End-to-End Predictive Machine Learning Pipeline",
        description: "Automated data ingestion, feature transformation, hyperparameter tuning, and ensemble modeling predicting customer churn.",
        category: "Machine Learning",
      },
      {
        title: "Deep Learning Computer Vision Defect Classifier",
        description: "Convolutional Neural Network utilizing transfer learning (ResNet) for automated real-time defect detection.",
        category: "Computer Vision",
      },
      {
        title: "Enterprise Retrieval-Augmented Generation (RAG) System",
        description: "Context-aware AI knowledge assistant connecting LangChain, embedding models, Vector DBs, and LLMs.",
        category: "Generative AI",
      },
      {
        title: "Real-Time AI Inference Microservice with FastAPI & Docker",
        description: "Containerized, low-latency REST API serving machine learning model predictions with request validation.",
        category: "Model Deployment",
      },
      {
        title: "Automated MLOps Experiment Tracking & Model Registry",
        description: "Continuous experiment logging tracking hyperparameters, model metrics, artifacts, and promotion pipelines.",
        category: "MLOps",
      },
      {
        title: "AI Security & Adversarial Attack Defense Pipeline",
        description: "Framework detecting prompt injections, input data poisoning, and model evasion attempts.",
        category: "AI Security",
      },
    ],
    learningOutcomes: [
      "Train, validate, and optimize core machine learning models.",
      "Automate data ingestion, model scoring, and endpoint deployment.",
      "Identify model vulnerabilities like data poisoning and prompt injection.",
      "Implement robust security patches for model input validation.",
      "Build deep neural networks and computer vision classifiers using PyTorch.",
      "Construct enterprise Retrieval-Augmented Generation (RAG) applications.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Python for Data Science, NumPy & Exploratory Analysis",
        topics: [
          "Python Advanced Features: List Comprehensions, Lambda, Generators, and OOP",
          "NumPy Vectorization, Matrix Operations, and Broadcasting",
          "Pandas DataFrames: Data Cleaning, Missing Value Imputation, and GroupBy",
          "Data Visualization with Matplotlib and Seaborn for Distribution Analysis",
        ],
        tools: ["Python", "NumPy", "Pandas", "Matplotlib", "Jupyter"],
        deliverable: "Comprehensive Exploratory Data Analysis & Cleaning Portfolio",
      },
      {
        moduleNumber: 2,
        title: "Supervised & Unsupervised Machine Learning",
        topics: [
          "Linear and Logistic Regression, Cost Functions, and Regularization",
          "Decision Trees, Random Forests, and Gradient Boosting (XGBoost)",
          "Unsupervised Clustering (K-Means, DBSCAN) and Dimensionality Reduction (PCA)",
          "Model Evaluation Metrics: Precision, Recall, F1-Score, and ROC-AUC Curves",
        ],
        tools: ["Scikit-Learn", "XGBoost", "Jupyter Notebook"],
        deliverable: "Enterprise Customer Churn Prediction Engine with Evaluation",
      },
      {
        moduleNumber: 3,
        title: "Deep Learning & Computer Vision with PyTorch",
        topics: [
          "Neural Networks: Perceptrons, Activation Functions, and Backpropagation",
          "PyTorch Tensors, Autograd, Custom Datasets, and DataLoader Pipelines",
          "Convolutional Neural Networks (CNNs) for Image Classification",
          "Transfer Learning, Fine-Tuning, and Data Augmentation Strategies",
        ],
        tools: ["PyTorch", "OpenCV", "CUDA"],
        deliverable: "Real-Time Computer Vision Classification & Defect Detection System",
      },
      {
        moduleNumber: 4,
        title: "Natural Language Processing (NLP), Transformers & GenAI (RAG)",
        topics: [
          "Text Preprocessing: Tokenization, Stemming, and TF-IDF",
          "Transformer Architecture, Self-Attention Mechanism, and BERT Models",
          "Large Language Models (LLMs), Prompt Engineering, and Few-Shot Learning",
          "Retrieval-Augmented Generation (RAG) with Vector Databases and LangChain",
        ],
        tools: ["Hugging Face", "Transformers", "LangChain", "ChromaDB"],
        deliverable: "Enterprise RAG Knowledge Assistant for Internal Documentation",
      },
      {
        moduleNumber: 5,
        title: "MLOps, FastAPI Model Deployment & Production Capstone",
        topics: [
          "Building High-Speed REST APIs with FastAPI for Model Inference",
          "Docker Containerization of AI Workloads and Dependency Isolation",
          "MLflow: Experiment Tracking, Model Registry, and Artifact Versioning",
          "Capstone: Production Deployed End-to-End AI Application",
        ],
        tools: ["FastAPI", "Docker", "MLflow", "Postman"],
        deliverable: "Production Deployed AI Application with Automated MLOps Tracking",
      },
    ],
    toolsAndTechnologies: [
      { name: "Python", category: "Programming", description: "Primary AI programming language" },
      { name: "PyTorch", category: "Deep Learning", description: "Dynamic neural network framework" },
      { name: "Scikit-Learn", category: "Machine Learning", description: "Classical statistical ML library" },
      { name: "Pandas", category: "Data Wrangling", description: "Data manipulation toolkit" },
      { name: "NumPy", category: "Math", description: "Numerical computing arrays" },
      { name: "Hugging Face", category: "NLP & LLM", description: "Pre-trained Transformer models" },
      { name: "LangChain", category: "GenAI", description: "LLM & RAG application framework" },
      { name: "FastAPI", category: "Deployment", description: "High-performance Python web API" },
      { name: "MLflow", category: "MLOps", description: "ML lifecycle management tool" },
      { name: "OpenCV", category: "Computer Vision", description: "Computer vision library" },
    ],
    industryProjects: [
      {
        title: "Enterprise RAG Knowledge Assistant with LangChain & Vector DB",
        description: "Develop a custom Retrieval-Augmented Generation application indexing technical documentation for domain-specific question answering.",
        deliverables: [
          "Document chunking and ChromaDB vector indexing",
          "LangChain conversational retrieval chain",
          "FastAPI web interface for real-time interaction",
        ],
        techStack: ["Python", "LangChain", "ChromaDB", "HuggingFace", "FastAPI"],
      },
      {
        title: "Real-Time Industrial Defect Detection Vision System",
        description: "Train and deploy a fine-tuned Convolutional Neural Network to classify manufacturing anomalies in real time from video feeds.",
        deliverables: [
          "PyTorch custom dataset pipeline with data augmentation",
          "Transfer learning model achieving 96%+ F1 score",
          "FastAPI inference endpoint with low latency",
        ],
        techStack: ["PyTorch", "OpenCV", "FastAPI", "Docker"],
      },
    ],
    careerPaths: [
      {
        role: "Machine Learning Engineer",
        demand: "Extremely High",
        salaryRange: "₹8 - 24 LPA",
        description: "Design, build, and deploy machine learning models into production systems.",
      },
      {
        role: "AI Application Developer",
        demand: "Very High",
        salaryRange: "₹8 - 22 LPA",
        description: "Integrate LLMs, vector search, and GenAI workflows into enterprise software.",
      },
      {
        role: "Data Scientist",
        demand: "High",
        salaryRange: "₹7 - 20 LPA",
        description: "Extract actionable insights, statistical models, and predictions from datasets.",
      },
      {
        role: "MLOps Engineer",
        demand: "Very High",
        salaryRange: "₹10 - 26 LPA",
        description: "Automate ML lifecycle, continuous training pipelines, and serving infrastructure.",
      },
    ],
    brochure: {
      title: "AI & ML Official Curriculum Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_AiMl_Brochure.pdf",
      previewPath: "/brochures/ai-ml/aiml-v1.pdf",
      downloadPath: "/brochures/artificial-intelligence.pdf",
      size: "2.1 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module AI & Machine Learning Syllabus",
        "PyTorch, Hugging Face, LangChain & MLOps Labs",
        "Mathematics, Supervised ML & GenAI Architecture",
        "AI Engineering Career Blueprint & Placement Support",
      ],
    },
    seo: {
      title: "AI & Machine Learning Training Program | TechDenLab",
      description: "Master AI & Machine Learning, PyTorch, Deep Learning, Generative AI, LLMs, NLP, Computer Vision, and MLOps through hands-on industry projects.",
      keywords: ["AI ML course", "Machine Learning training", "PyTorch deep learning", "Generative AI course", "TechDenLab AI"],
    },
    relatedDomainSlugs: ["big-data", "devops", "aws-cloud"],
  },

  // 6. Computer Networking (CN)
  {
    slug: "computer-networking",
    aliases: ["cn", "networking", "network-engineering"],
    title: "Computer Networks & Infrastructure",
    shortTitle: "Networking",
    badge: "Industry-Oriented Training Program",
    tagline: "Master OSI & TCP/IP Protocols, Enterprise Routing & Switching, VLANs, Subnetting, Firewalls, and Packet Analysis.",
    description: "The foundational bedrock of all computing. Trace packets across protocols, configure switches/routers, and lock down secure firewalls.",
    iconName: "Network",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World Network Topologies",
      labsCount: "Hands-on Packet Tracer Labs",
      certification: "CCNA Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Whether in cloud systems, cyber security operations, or distributed software engineering, a deep mastery of networking is essential. This program teaches you packet-level networking mechanics from the ground up — from configuring enterprise VLAN trunks and dynamic routing protocols (OSPF, BGP) to analyzing live Wireshark captures.",
      pillars: [
        {
          title: "Layer 2 Switching & VLANs",
          description: "Configure enterprise switches, 802.1Q VLAN trunking, Spanning Tree Protocol (STP), and EtherChannel link aggregation.",
        },
        {
          title: "Layer 3 Routing & IP Protocols",
          description: "Master IPv4/IPv6 subnetting, CIDR, inter-VLAN routing, and dynamic routing protocols including OSPF and BGP.",
        },
        {
          title: "Network Security & Packet Inspection",
          description: "Establish Access Control Lists (ACLs), stateful firewall filtering, IPsec VPN tunnels, and packet inspection with Wireshark.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Network Models & Subnetting",
        skills: ["OSI 7 Layers", "TCP/IP Suite", "IPv4 Subnetting & VLSM", "IPv6 Addressing"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Enterprise Switching & VLANs",
        skills: ["Cisco IOS CLI", "VLANs & Trunks (802.1Q)", "Spanning Tree (STP)", "EtherChannel"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "Dynamic Routing Protocols",
        skills: ["Inter-VLAN Routing", "OSPF Protocol", "BGP Basics", "Static Routing"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Core IP Services & Security",
        skills: ["DHCP & DNS", "NAT / PAT", "Access Control Lists (ACLs)", "IPsec VPNs"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Wireshark Diagnostics & Capstone",
        skills: ["Wireshark Packet Analysis", "Network Troubleshooting", "Python Automation", "Campus Capstone"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Multi-VLAN Enterprise Switching Topology",
        description: "Redundant Layer 2 network with VLAN segmentation, Rapid Spanning Tree Protocol (RSTP), and EtherChannel port bonding.",
        category: "Enterprise Switching",
      },
      {
        title: "Multi-Area OSPF Dynamic Routing Architecture",
        description: "High-speed routing configuration across campus branches with route summarization and fast convergence.",
        category: "Dynamic Routing",
      },
      {
        title: "Secure Gateway with NAT/PAT & Extended ACLs",
        description: "Edge firewall router converting private subnets to public IPs with granular port and protocol filtering rules.",
        category: "Network Security",
      },
      {
        title: "Site-to-Site Encrypted IPsec VPN Tunnel",
        description: "Cryptographically secure WAN tunnel linking remote corporate branches across untrusted public networks.",
        category: "VPN & Encryption",
      },
      {
        title: "Wireshark Protocol Troubleshooting Suite",
        description: "Packet capture diagnostics isolating TCP retransmissions, DNS delays, DHCP handshakes, and ARP anomalies.",
        category: "Packet Analysis",
      },
      {
        title: "Automated Network Configuration Scripts (Python)",
        description: "Script automating VLAN creation, interface configurations, and backup archiving across network devices.",
        category: "Network Automation",
      },
    ],
    learningOutcomes: [
      "Differentiate and map protocols across the 7 layers of the OSI model.",
      "Configure local and wide-area routing tables and VLAN segmentation.",
      "Establish access control lists and stateful firewall filtering rules.",
      "Debug networking bottlenecks using packet analyzers (Wireshark).",
      "Calculate complex IPv4 subnets using VLSM and configure IPv6.",
      "Implement dynamic routing using Open Shortest Path First (OSPF).",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Networking Models, Topologies & IPv4/IPv6 Subnetting",
        topics: [
          "Network Topologies (Star, Mesh) and Physical Cabling Standards",
          "In-Depth Exploration of OSI 7-Layer and TCP/IP 4-Layer Models",
          "IPv4 Structure, Classes, Subnetting (CIDR), and VLSM Calculations",
          "IPv6 Address Architecture, Global Unicast, and Link-Local Addressing",
        ],
        tools: ["Cisco Packet Tracer", "Subnet Calculator"],
        deliverable: "VLSM Subnetting Matrix & Network Addressing Scheme",
      },
      {
        moduleNumber: 2,
        title: "Ethernet Switching, VLANs & Spanning Tree (STP)",
        topics: [
          "Switch Boot Process, Cisco IOS CLI Modes, and Configuration Backups",
          "MAC Address Table Learning, Aging, and Frame Forwarding",
          "VLAN Segmentation, Access Ports, and 802.1Q Trunk Port Configuration",
          "Spanning Tree Protocol (STP, RSTP) & Link Aggregation (EtherChannel)",
        ],
        tools: ["Cisco Packet Tracer", "Cisco IOS"],
        deliverable: "Redundant Multi-VLAN Switched Campus Topology",
      },
      {
        moduleNumber: 3,
        title: "IP Routing Protocols (Static Routing & OSPF)",
        topics: [
          "Router Architecture, Routing Table Lookup Logic, and Administrative Distance",
          "Static Routing, Default Routes, and Floating Static Routes",
          "Inter-VLAN Routing (Router-on-a-Stick & Layer 3 Switch SVIs)",
          "Open Shortest Path First (OSPFv2): Neighbor Adjacencies and Metric Calculation",
        ],
        tools: ["Cisco Packet Tracer", "GNS3"],
        deliverable: "Multi-Area OSPF Dynamic Routing Infrastructure",
      },
      {
        moduleNumber: 4,
        title: "Core IP Services: DHCP, DNS, NAT/PAT & ACLs",
        topics: [
          "DHCP Server & Relay Agent Configuration (DORA process)",
          "Domain Name System (DNS) Resolution Hierarchy and Record Types",
          "Network Address Translation: Static NAT, Dynamic NAT, and Overload (PAT)",
          "Standard and Extended Access Control Lists (ACLs) with Port Filtering",
        ],
        tools: ["Cisco Packet Tracer", "GNS3"],
        deliverable: "Enterprise IP Services & NAT Gateway Topology",
      },
      {
        moduleNumber: 5,
        title: "Network Security, Wireshark Diagnostics & Capstone",
        topics: [
          "Site-to-Site IPsec VPN Tunnels (IKE Phase 1 & 2, ESP, Crypto Maps)",
          "Deep Packet Capture Analysis using Wireshark for Protocol Troubleshooting",
          "Introduction to Network Automation with Python and Netmiko",
          "Capstone: Full Enterprise Campus Network Design and Verification",
        ],
        tools: ["Wireshark", "Cisco Packet Tracer", "Python"],
        deliverable: "Hardened Perimeter Network with IPsec Tunnel & Wireshark Audit",
      },
    ],
    toolsAndTechnologies: [
      { name: "Cisco Packet Tracer", category: "Simulation", description: "Network topology simulator" },
      { name: "GNS3", category: "Virtualization", description: "Hardware network emulator" },
      { name: "Wireshark", category: "Packet Analysis", description: "Protocol packet analyzer" },
      { name: "Cisco IOS", category: "Operating System", description: "Enterprise router/switch OS" },
      { name: "Python", category: "Automation", description: "Network device automation scripts" },
      { name: "PuTTY / SSH", category: "Management", description: "Secure CLI remote terminal" },
    ],
    industryProjects: [
      {
        title: "Multi-Site Enterprise Campus Network with OSPF",
        description: "Design and implement a complete corporate network infrastructure connecting headquarters and two branch offices using OSPF dynamic routing.",
        deliverables: [
          "Layer 3 switching and Inter-VLAN routing setup",
          "OSPF multi-area design with route summarization",
          "Sub-second failover testing with redundant links",
        ],
        techStack: ["Cisco Packet Tracer", "Cisco IOS", "OSPF", "VLANs"],
      },
      {
        title: "Zero-Trust Network Perimeter with Extended ACLs & IPsec VPN",
        description: "Build an edge security perimeter with stateful NAT/PAT, strict inbound/outbound extended Access Control Lists, and an encrypted IPsec VPN tunnel.",
        deliverables: [
          "Port and protocol level access control matrix",
          "Working IPsec crypto map configuration",
          "Wireshark verification logs",
        ],
        techStack: ["Cisco IOS", "IPsec", "ACLs", "Wireshark"],
      },
    ],
    careerPaths: [
      {
        role: "Network Engineer",
        demand: "Very High",
        salaryRange: "₹5 - 15 LPA",
        description: "Configure, operate, and maintain enterprise routing, switching, and firewall hardware.",
      },
      {
        role: "Network Administrator",
        demand: "High",
        salaryRange: "₹4.5 - 12 LPA",
        description: "Manage day-to-day network operations, IP allocation, and connectivity troubleshooting.",
      },
      {
        role: "Network Security Engineer",
        demand: "High",
        salaryRange: "₹7 - 18 LPA",
        description: "Design and enforce firewall rules, VPN tunnels, and intrusion prevention systems.",
      },
      {
        role: "Systems & Network Specialist",
        demand: "High",
        salaryRange: "₹6 - 16 LPA",
        description: "Oversee data center networks, WAN links, and enterprise interconnectivity.",
      },
    ],
    brochure: {
      title: "Computer Networks Official Curriculum Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_ComputerNetworking_Brochure.pdf",
      previewPath: "/brochures/computer-networking/networking-v1.pdf",
      downloadPath: "/brochures/computer-networking.pdf",
      size: "2.2 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module CCNA-Aligned Networking Syllabus",
        "Hands-On Cisco Packet Tracer & GNS3 Topologies",
        "Wireshark Packet Analysis & Troubleshooting",
        "Network Engineering Career Blueprint",
      ],
    },
    seo: {
      title: "Computer Networking Training Program | TechDenLab",
      description: "Master Computer Networking, Cisco CCNA, OSI model, Routing (OSPF/BGP), Switching (VLAN/STP), Wireshark packet analysis, and Python automation.",
      keywords: ["Computer Networking course", "CCNA training", "OSPF course", "VLAN switching", "Wireshark packet analysis", "TechDenLab Networking"],
    },
    relatedDomainSlugs: ["cyber-security", "aws-cloud", "operating-systems"],
  },

  // 7. Database Management Systems (DBMS)
  {
    slug: "dbms",
    aliases: ["database-management", "databases", "sql"],
    title: "Database Management Systems (DBMS)",
    shortTitle: "DBMS & SQL",
    badge: "Industry-Oriented Training Program",
    tagline: "Master Relational Database Architecture, Advanced SQL, Normalization, ACID Transactions, Indexing, and Query Optimization.",
    description: "Learn relational databases, SQL, normalization, transactions, indexing, query optimization and enterprise database design through practical examples and projects.",
    iconName: "Database",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World Database Projects",
      labsCount: "Hands-on Practical Labs",
      certification: "Industry-Oriented Curriculum",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Master the fundamentals of modern database systems through practical learning, real-world projects, and hands-on SQL development. Learn to design, build, secure, and optimize enterprise-grade databases using industry-standard tools and best practices.",
      pillars: [
        {
          title: "Relational Database Design",
          description: "Master entity-relationship (ER) modeling, schema normalization (1NF–BCNF), and integrity constraints.",
        },
        {
          title: "SQL & Database Programming",
          description: "Write advanced multi-table joins, subqueries, Common Table Expressions (CTEs), window functions, and stored procedures.",
        },
        {
          title: "Transactions & Query Optimization",
          description: "Implement ACID guarantees, concurrency control, B-tree indexing strategies, and query performance tuning.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Database Fundamentals & ER Design",
        skills: ["DBMS Architecture", "ER Modeling", "Relational Model", "DDL / DML Commands"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Relational Database Normalization",
        skills: ["Functional Dependencies", "1NF, 2NF, 3NF & BCNF", "Integrity Constraints", "Key Constraints"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "SQL Programming Mastery",
        skills: ["Advanced Joins", "Subqueries & Aggregations", "Views & CTEs", "Window Functions"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "PL/SQL & Database Programmability",
        skills: ["Stored Procedures", "User Functions", "Triggers", "Cursor Management"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Transactions, Optimization & Tools",
        skills: ["ACID Properties", "Concurrency & Locking", "B-Tree Indexes", "Query Profiling"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Enterprise Relational E-Commerce Database Schema",
        description: "Normalized 3NF/BCNF database layout handling products, orders, inventory, payments, and reviews with constraints.",
        category: "Schema Design",
      },
      {
        title: "High-Performance SQL Analytics Engine",
        description: "Analytical SQL query suite utilizing Window Functions and recursive CTEs for financial reporting.",
        category: "Advanced SQL",
      },
      {
        title: "Transaction Management & Concurrency Simulator",
        description: "Concurrent transaction simulator demonstrating ACID properties, locking levels, and deadlock resolution.",
        category: "ACID Transactions",
      },
      {
        title: "Query Indexing & Latency Optimization Suite",
        description: "Optimization case study using B-Tree and Composite indexes to reduce large-scale query execution latencies.",
        category: "Query Optimization",
      },
      {
        title: "Automated Stored Procedures & Audit Triggers",
        description: "PL/pgSQL business logic functions and triggers logging all table updates to a secure immutable audit ledger.",
        category: "Database Programmability",
      },
      {
        title: "High-Availability Master-Replica Database Cluster",
        description: "Streaming replication configuration with automated read-only load balancing and scheduled backup recovery.",
        category: "High Availability",
      },
    ],
    learningOutcomes: [
      "Master relational database concepts, SQL queries, and normalization techniques.",
      "Design schemas and deploy databases using MySQL or PostgreSQL.",
      "Implement transactional integrity and concurrency control.",
      "Optimize database performance with indexing and query tuning.",
      "Develop stored procedures, functions, and automated database triggers.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Database Fundamentals & ER Modeling",
        topics: [
          "DBMS Architecture, 3-Schema Architecture, and Data Independence",
          "Entity-Relationship (ER) Modeling: Entities, Attributes, Relationships, Cardinality",
          "Relational Model: Tuples, Relations, Primary Keys, Foreign Keys, and Constraints",
          "Core SQL DDL and DML Commands (CREATE, ALTER, INSERT, UPDATE, DELETE)",
        ],
        tools: ["PostgreSQL", "MySQL", "pgAdmin", "Draw.io ERD"],
        deliverable: "Enterprise ER Diagram & Initial Relational Schema",
      },
      {
        moduleNumber: 2,
        title: "Relational Database Design & Normalization (1NF–BCNF)",
        topics: [
          "Anomalies in Unnormalized Relations (Insertion, Deletion, Update)",
          "Functional Dependencies, Attribute Closure, and Candidate Keys",
          "First Normal Form (1NF), Second Normal Form (2NF), Third Normal Form (3NF)",
          "Boyce-Codd Normal Form (BCNF) and Lossless Decomposition Verification",
        ],
        tools: ["PostgreSQL", "DBeaver"],
        deliverable: "Fully Normalized 3NF/BCNF Database Architecture",
      },
      {
        moduleNumber: 3,
        title: "SQL Programming & Advanced Querying",
        topics: [
          "Inner, Left, Right, Full Outer Joins, and Self Joins",
          "Subqueries (Correlated and Non-Correlated) and Aggregate Functions",
          "Common Table Expressions (CTEs) and Recursive Queries",
          "Window Functions (ROW_NUMBER, RANK, DENSE_RANK, LEAD, LAG)",
        ],
        tools: ["PostgreSQL", "pgAdmin", "MySQL Workbench"],
        deliverable: "Complex Analytical Reporting SQL Query Portfolio",
      },
      {
        moduleNumber: 4,
        title: "PL/SQL & Database Programmability",
        topics: [
          "Stored Procedures, User-Defined Functions, and Variable Declarations",
          "Control Structures, Exception Handling, and Explicit Cursors",
          "Row-Level and Statement-Level Triggers (BEFORE / AFTER triggers)",
          "Database Security, User Roles, and Granular Permissions (GRANT / REVOKE)",
        ],
        tools: ["PostgreSQL PL/pgSQL", "MySQL Stored Procs"],
        deliverable: "Automated Stored Procedures & Audit Trigger System",
      },
      {
        moduleNumber: 5,
        title: "Transactions, Concurrency Control & Query Optimization",
        topics: [
          "Transaction Concepts, ACID Properties, and Commit/Rollback Workflows",
          "Concurrency Anomalies and Two-Phase Locking (2PL) Protocols",
          "Database Indexing: B-Tree Indexes, Hash Indexes, and Composite Keys",
          "Query Optimization using EXPLAIN and EXPLAIN ANALYZE Execution Plans",
        ],
        tools: ["PostgreSQL", "EXPLAIN ANALYZE", "Docker"],
        deliverable: "High-Performance Replicated Database with Query Optimization Suite",
      },
    ],
    toolsAndTechnologies: [
      { name: "PostgreSQL", category: "RDBMS", description: "Advanced relational database engine" },
      { name: "MySQL", category: "RDBMS", description: "Popular enterprise relational database" },
      { name: "pgAdmin", category: "Management", description: "PostgreSQL administrative console" },
      { name: "DBeaver", category: "GUI Client", description: "Universal database tool for developers" },
      { name: "EXPLAIN ANALYZE", category: "Profiling", description: "Query plan analysis profiler" },
      { name: "PL/pgSQL", category: "Programmability", description: "Procedural language for PostgreSQL" },
    ],
    industryProjects: [
      {
        title: "High-Volume Banking Transaction System with ACID Guarantees",
        description: "Design and implement a banking ledger database supporting concurrent account transfers, automated interest calculations, and atomic commit guarantees.",
        deliverables: [
          "Normalized schema with foreign key cascade controls",
          "Stored procedures executing atomic fund transfers with row locking",
          "Deadlock stress test verification report",
        ],
        techStack: ["PostgreSQL", "PL/pgSQL", "pgAdmin", "Docker"],
      },
      {
        title: "Database Query Optimization & Indexing Benchmark Suite",
        description: "Optimize an un-indexed multi-million row transaction database, analyzing slow queries with EXPLAIN ANALYZE and implementing strategic B-tree indexes.",
        deliverables: [
          "Before and after query plan comparison diagrams",
          "Composite indexing strategy reducing query costs by 95%",
          "Automated index usage and maintenance script",
        ],
        techStack: ["PostgreSQL", "EXPLAIN ANALYZE", "SQL Profiler"],
      },
    ],
    careerPaths: [
      {
        role: "Database Administrator (DBA)",
        demand: "High",
        salaryRange: "₹6 - 18 LPA",
        description: "Maintain database performance, security, backups, replication, and high availability.",
      },
      {
        role: "Database Engineer",
        demand: "Very High",
        salaryRange: "₹7 - 20 LPA",
        description: "Design relational schemas, optimize complex SQL queries, and implement data pipelines.",
      },
      {
        role: "SQL / BI Developer",
        demand: "High",
        salaryRange: "₹5 - 14 LPA",
        description: "Write analytical queries, build data models, and extract insights from databases.",
      },
      {
        role: "Backend Engineer (Data Tier)",
        demand: "Very High",
        salaryRange: "₹8 - 22 LPA",
        description: "Integrate database operations, ORM layers, and caching strategies in software services.",
      },
    ],
    brochure: {
      title: "Database Management Systems Official Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_DBMS_Brochure.pdf",
      previewPath: "/brochures/dbms/dbms-v1.pdf",
      downloadPath: "/brochures/dbms.pdf",
      size: "2.1 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module DBMS & SQL Training Curriculum",
        "Relational Schema Design & Normalization (1NF–BCNF)",
        "PL/SQL Programming, Stored Procedures & Triggers",
        "Query Optimization & Indexing Benchmark Case Studies",
      ],
    },
    seo: {
      title: "DBMS & SQL Training Program | TechDenLab",
      description: "Master Database Management Systems (DBMS), Advanced SQL, Normalization, ACID Transactions, Indexing, and Query Optimization in PostgreSQL and MySQL.",
      keywords: ["DBMS course", "SQL training", "PostgreSQL course", "Database Normalization", "Query Optimization", "TechDenLab DBMS"],
    },
    relatedDomainSlugs: ["big-data", "operating-systems", "aws-cloud"],
  },

  // 8. Operating Systems & Linux Internals
  {
    slug: "operating-systems",
    aliases: ["os", "operating-system", "linux-internals", "linux"],
    title: "Operating Systems & Linux Internals",
    shortTitle: "Operating Systems",
    badge: "Industry-Oriented Training Program",
    tagline: "Master Process Scheduling, Virtual Memory, Concurrency, Synchronization, Deadlocks, File Systems, and Linux System Calls.",
    description: "Master process scheduling, memory management, synchronization, deadlocks, file systems, Linux internals and operating system concepts essential for software engineers.",
    iconName: "Cpu",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real System Projects",
      labsCount: "Hands-on C & Linux Labs",
      certification: "Linux Foundation Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Operating systems form the vital interface between hardware and application software. Understanding how kernels allocate CPU cycles, manage virtual memory pages, handle interrupts, and schedule threads gives software engineers an extraordinary competitive edge. This course combines core OS theory with hands-on C system programming and Linux internals analysis.",
      pillars: [
        {
          title: "Process Management & Concurrency",
          description: "Understand process lifecycles, context switching, CPU scheduling algorithms, and POSIX multithreading (pthreads).",
        },
        {
          title: "Memory Management & Virtual Memory",
          description: "Master paging, page tables, TLBs, segmentation, page replacement algorithms, and memory allocators.",
        },
        {
          title: "System Calls & Linux Kernel Internals",
          description: "Trace system calls with strace, interact with the Virtual File System (VFS/Inodes), and explore kernel operations.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "OS Architecture & System Calls",
        skills: ["Kernel vs. User Mode", "Dual-Mode Operations", "fork() / exec() Calls", "Process Control Blocks"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Processes, Threads & Scheduling",
        skills: ["CPU Scheduling", "Round Robin / CFS", "POSIX Pthreads", "Race Conditions"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "Synchronization & Deadlocks",
        skills: ["Mutex & Semaphores", "Critical Section", "Deadlock Prevention", "Banker's Algorithm"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Virtual Memory & Paging",
        skills: ["Paging Architecture", "TLB Hit Rates", "Page Replacement (LRU)", "Demand Paging"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "File Systems & Linux Capstone",
        skills: ["Inodes & Superblocks", "Virtual File System", "strace Profiling", "Custom Unix Shell"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Custom Unix Command-Line Shell in C",
        description: "Interactive command interpreter supporting command execution with fork/exec, pipeline piping (|), and file redirection (<, >).",
        category: "Systems Programming",
      },
      {
        title: "Multi-Threaded Task Scheduler (POSIX Pthreads)",
        description: "Thread pool implementation with worker threads, thread-safe task queues, and dynamic priority scheduling.",
        category: "Concurrency",
      },
      {
        title: "Virtual Memory Page Replacement Simulator",
        description: "Simulation tool evaluating page fault rates across FIFO, Optimal, and LRU page replacement algorithms.",
        category: "Memory Management",
      },
      {
        title: "Thread-Safe Producer-Consumer Pipeline with Semaphores",
        description: "Shared circular buffer coordinating multiple producer and consumer threads using mutex locks and POSIX semaphores.",
        category: "Synchronization",
      },
      {
        title: "Inode-Based File System Navigator & Ext4 Inspector",
        description: "C utility parsing raw disk sectors to extract superblock metadata, inode tables, and direct/indirect block pointers.",
        category: "File Systems",
      },
      {
        title: "Linux Performance Profiler & System Call Tracer",
        description: "Diagnostic tool utilizing strace and perf to trace system calls and profile memory leaks.",
        category: "Kernel Diagnostics",
      },
    ],
    learningOutcomes: [
      "Understand process execution, threads, concurrency, and CPU scheduling.",
      "Implement memory management models and paging/segmentation policies.",
      "Understand system calls, synchronization, and deadlock prevention.",
      "Explore Linux internals, file systems structure, and storage management.",
      "Develop multi-threaded systems programs in C using POSIX Pthreads.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Operating Systems Structure & System Calls",
        topics: [
          "Operating System Functions, Monolithic vs. Microkernel Architectures",
          "Dual-Mode Operation: User Space, Kernel Space, Privileged Instructions",
          "Interrupt Handling, Trap Mechanisms, and System Call Workflows",
          "C System Programming: Process Creation with fork(), exec(), and wait()",
        ],
        tools: ["Linux CLI", "GCC", "GDB"],
        deliverable: "Custom Command Execution Utility in C",
      },
      {
        moduleNumber: 2,
        title: "Process Lifecycle & CPU Scheduling Algorithms",
        topics: [
          "Process States, Process Control Block (PCB), and Context Switching",
          "Inter-Process Communication (IPC): Pipes, Named Pipes, Shared Memory",
          "CPU Scheduling Criteria: Turnaround Time, Waiting Time, Response Time",
          "Algorithms: FCFS, SJF, Priority Scheduling, Round Robin, Multi-Level Queues",
        ],
        tools: ["C/C++", "Linux", "GDB"],
        deliverable: "CPU Scheduling Simulator & Benchmarking Suite",
      },
      {
        moduleNumber: 3,
        title: "Process Synchronization & Deadlock Resolution",
        topics: [
          "Critical Section Problem, Race Conditions, and Peterson's Algorithm",
          "POSIX Pthreads: pthread_create, pthread_join, pthread_mutex",
          "Synchronization: Mutex Locks, Counting & Binary Semaphores, Condition Variables",
          "Deadlock Detection, Avoidance, and Banker's Algorithm Implementation",
        ],
        tools: ["POSIX Pthreads", "Valgrind"],
        deliverable: "Thread-Safe Multi-Worker Queue with Semaphores",
      },
      {
        moduleNumber: 4,
        title: "Memory Management & Virtual Memory Architecture",
        topics: [
          "Physical vs. Virtual Address Spaces, Memory Management Unit (MMU)",
          "Paging Architecture, Page Tables, and Translation Lookaside Buffer (TLB)",
          "Demand Paging, Page Fault Handling, and Page Replacement (FIFO, LRU, Clock)",
          "Thrashing Prevention, Working Set Model, and Kernel Allocators",
        ],
        tools: ["Linux Memory Profiler", "Valgrind Massif"],
        deliverable: "Virtual Memory Simulator & Page Fault Analyzer",
      },
      {
        moduleNumber: 5,
        title: "File Systems, Linux Internals & Systems Capstone",
        topics: [
          "File System Concepts, Directory Structures, Allocation Methods",
          "Linux Virtual File System (VFS), Inode Structure, Superblocks, and Ext4",
          "System Call Tracing with strace and Performance Profiling with perf",
          "Capstone: Full Custom Unix Shell & Process Manager Implementation",
        ],
        tools: ["strace", "perf", "Linux VFS", "GCC"],
        deliverable: "Complete Unix Shell with Process Management & Redirection",
      },
    ],
    toolsAndTechnologies: [
      { name: "Linux / Ubuntu", category: "OS", description: "Primary operating system environment" },
      { name: "GCC / GDB", category: "Toolchain", description: "GNU C compiler and debugging tool" },
      { name: "POSIX Pthreads", category: "Concurrency", description: "Multithreading library for Unix" },
      { name: "Valgrind", category: "Memory Check", description: "Memory leak and thread race detector" },
      { name: "strace", category: "Diagnostics", description: "System call tracer for process monitoring" },
      { name: "perf", category: "Profiling", description: "Linux kernel profiling and performance tool" },
    ],
    industryProjects: [
      {
        title: "Custom Unix Command-Line Shell in C",
        description: "Build an interactive shell interpreter capable of executing user commands, running background processes, and supporting multi-stage pipelines.",
        deliverables: [
          "Lexical parsing of user command strings",
          "Process creation and execution via fork() and execvp()",
          "Piping and I/O redirection implementation using pipe() and dup2()",
        ],
        techStack: ["C", "GCC", "Linux System Calls", "GDB"],
      },
      {
        title: "Thread-Safe Multi-Threaded Server in C",
        description: "Develop a lightweight multi-threaded server utilizing a thread pool and sockets to handle concurrent requests.",
        deliverables: [
          "POSIX socket creation and listening loop",
          "Thread pool worker implementation with mutex-protected queue",
          "Concurrent request handling benchmarked with ApacheBench",
        ],
        techStack: ["C", "Pthreads", "Sockets", "Linux"],
      },
    ],
    careerPaths: [
      {
        role: "Systems Software Engineer",
        demand: "Very High",
        salaryRange: "₹8 - 24 LPA",
        description: "Build low-level software, runtime engines, operating system utilities, and drivers.",
      },
      {
        role: "Linux Systems Administrator",
        demand: "High",
        salaryRange: "₹5 - 14 LPA",
        description: "Manage Linux servers, kernel tuning, process monitoring, and automation scripts.",
      },
      {
        role: "Embedded Systems Engineer",
        demand: "High",
        salaryRange: "₹7 - 18 LPA",
        description: "Program hardware microcontrollers, RTOS kernels, and resource-constrained devices.",
      },
      {
        role: "Infrastructure Engineer",
        demand: "Very High",
        salaryRange: "₹9 - 22 LPA",
        description: "Optimize high-throughput infrastructure software and container runtime internals.",
      },
    ],
    brochure: {
      title: "Operating Systems Official Curriculum Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_OperatingSystems_Brochure.pdf",
      previewPath: "/brochures/operating-systems/os-v1.pdf",
      downloadPath: "/brochures/operating-systems.pdf",
      size: "2.2 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module Operating Systems Syllabus",
        "POSIX C Systems Programming & Multithreading Labs",
        "Virtual Memory Architecture & File System Internals",
        "Systems Engineering Career Roadmap",
      ],
    },
    seo: {
      title: "Operating Systems & Linux Training Program | TechDenLab",
      description: "Master Operating Systems, Linux Internals, Process Scheduling, Virtual Memory, Concurrency, POSIX Pthreads, and System Programming in C.",
      keywords: ["Operating Systems course", "Linux internals training", "System Programming in C", "Process Scheduling", "TechDenLab OS"],
    },
    relatedDomainSlugs: ["computer-networking", "devops", "cyber-security"],
  },

  // 9. Big Data Technologies & Distributed Computing
  {
    slug: "big-data",
    aliases: ["bigdata", "data-science", "data-engineering"],
    title: "Big Data Technologies",
    shortTitle: "Big Data",
    badge: "Industry-Oriented Training Program",
    tagline: "Master Hadoop, Apache Spark, Kafka Event Streaming, Hive Data Warehousing, and Scalable Enterprise Data Pipelines.",
    description: "Understand modern distributed data processing using Hadoop, Spark, Kafka, Hive and scalable data engineering pipelines for enterprise analytics.",
    iconName: "Layers",
    stats: {
      duration: "30 Sessions",
      modulesCount: "5 Core Modules",
      projectsCount: "Real-World Data Pipelines",
      labsCount: "Hands-on Cluster Labs",
      certification: "Big Data & Spark Aligned",
    },
    trainingFeatures: [
      "Industry Mentors",
      "Real Projects",
      "Hands-on Labs",
      "Placement Support",
      "Certificate of Mastery",
      "1:1 Career Guidance",
    ],
    overview: {
      summary: "Understand modern distributed data processing using Hadoop Ecosystem, Apache Spark, Kafka event streaming, Hive data warehousing, and scalable data engineering lakehouses for enterprise analytics.",
      pillars: [
        {
          title: "Distributed Storage & Compute",
          description: "Master Hadoop HDFS fault-tolerant block storage, YARN cluster resource scheduling, and MapReduce distributed execution.",
        },
        {
          title: "In-Memory Analytics (Apache Spark)",
          description: "Build batch and streaming data transformation pipelines using Spark Core, Spark SQL DataFrames, and PySpark.",
        },
        {
          title: "Real-Time Streaming & Lakehouses",
          description: "Process real-time streaming data with Apache Kafka and build ACID-compliant data lakes using Delta Lake.",
        },
      ],
    },
    progressionRoadmap: [
      {
        phase: "Phase 1",
        title: "Big Data Landscape & HDFS",
        skills: ["Big Data 5 Vs", "HDFS Block Storage", "NameNodes & DataNodes", "YARN Scheduling"],
        badge: "Module 1",
      },
      {
        phase: "Phase 2",
        title: "Data Warehousing with Hive",
        skills: ["Apache HiveQL", "Managed vs. External Tables", "Partitioning & Bucketing", "Parquet Formats"],
        badge: "Module 2",
      },
      {
        phase: "Phase 3",
        title: "Apache Spark & PySpark",
        skills: ["Spark Core & RDDs", "Spark SQL DataFrames", "Catalyst Optimizer", "PySpark Transforms"],
        badge: "Module 3",
      },
      {
        phase: "Phase 4",
        title: "Event Streaming with Kafka",
        skills: ["Kafka Topics & Partitions", "Spark Structured Streaming", "Event-Time Processing", "Watermarking"],
        badge: "Module 4",
      },
      {
        phase: "Phase 5",
        title: "Delta Lake & Capstone Pipeline",
        skills: ["Delta Lake ACID", "Time Travel Queries", "Data Orchestration", "End-to-End Lakehouse"],
        badge: "Module 5",
      },
    ],
    whatYouWillBuild: [
      {
        title: "Distributed Batch ETL Pipeline using PySpark & Parquet",
        description: "High-performance data ingestion and transformation pipeline processing millions of raw JSON logs into partitioned Parquet lake storage.",
        category: "Batch Processing",
      },
      {
        title: "Real-Time Financial Fraud Detection Streaming Pipeline",
        description: "Event-driven fraud detection engine consuming credit card transactions from Apache Kafka, running Spark Structured Streaming anomaly checks.",
        category: "Real-Time Streaming",
      },
      {
        title: "Enterprise Data Warehouse Schema with Apache Hive",
        description: "Optimized HiveQL data warehouse with partitioned fact and dimension tables supporting high-speed analytical aggregate queries.",
        category: "Data Warehousing",
      },
      {
        title: "ACID Lakehouse Pipeline with Delta Lake & Time Travel",
        description: "Reliable data lake implementation with ACID transactions, schema enforcement, and historical data versioning.",
        category: "Lakehouse Architecture",
      },
      {
        title: "Automated Big Data Pipeline Orchestration",
        description: "Production pipeline managing scheduled data ingestion, data quality validation tasks, and notification alerting.",
        category: "Data Orchestration",
      },
      {
        title: "Multi-Node Distributed Hadoop Cluster Environment",
        description: "Configured Hadoop cluster running HDFS replication, YARN resource manager, and distributed job execution nodes.",
        category: "Distributed Infrastructure",
      },
    ],
    learningOutcomes: [
      "Understand distributed systems architectures and Hadoop Ecosystem.",
      "Build scalable batch and stream processing pipelines with Apache Spark.",
      "Implement event streaming pipelines using Apache Kafka.",
      "Write queries and build analytics tables with Apache Hive.",
      "Build reliable, ACID-compliant Lakehouse storage using Delta Lake.",
    ],
    curriculumModules: [
      {
        moduleNumber: 1,
        title: "Big Data Landscape & Hadoop Ecosystem (HDFS & YARN)",
        topics: [
          "The 5 Vs of Big Data (Volume, Velocity, Variety, Veracity, Value)",
          "HDFS Architecture: NameNode, Secondary NameNode, DataNodes, Block Replication",
          "HDFS Command Line Operations, Web UI Monitoring, and Fault Tolerance",
          "YARN (Yet Another Resource Negotiator) Architecture: ResourceManager and NodeManagers",
        ],
        tools: ["Hadoop HDFS", "YARN", "Linux"],
        deliverable: "Multi-Node Hadoop Cluster Configuration & HDFS Data Store",
      },
      {
        moduleNumber: 2,
        title: "Data Warehousing with Apache Hive & Columnar Formats",
        topics: [
          "Hive Architecture, Metastore Database, and HiveQL Execution Engine",
          "Managed (Internal) vs. External Tables, Data Types, and SerDes",
          "Performance Optimization: Static & Dynamic Partitioning, Bucketing",
          "Columnar Storage Formats: Apache Parquet, ORC, Snappy Compression",
        ],
        tools: ["Apache Hive", "Beeline CLI", "Parquet"],
        deliverable: "Partitioned & Columnar Enterprise Data Warehouse Schema",
      },
      {
        moduleNumber: 3,
        title: "Apache Spark Fundamentals & Spark SQL DataFrames",
        topics: [
          "Spark In-Memory Computation vs. MapReduce Disk I/O",
          "Spark Cluster Architecture: Driver Program, Cluster Manager, and Executors",
          "Resilient Distributed Datasets (RDDs): Transformations vs. Actions",
          "Spark SQL, DataFrames, Catalyst Optimizer, and PySpark Performance Tuning",
        ],
        tools: ["Apache Spark", "PySpark", "Jupyter"],
        deliverable: "Core PySpark Distributed Transformation & Analytics Pipeline",
      },
      {
        moduleNumber: 4,
        title: "Real-Time Event Streaming with Apache Kafka & Spark Streaming",
        topics: [
          "Kafka Architecture: Topics, Partitions, Offsets, Brokers, and Consumer Groups",
          "Producers, Consumers, Load Balancing, and Message Serialization",
          "Spark Structured Streaming: Streaming DataFrames, Triggers, and Output Modes",
          "Window Aggregations, Event-Time Processing, and Watermarking for Late Data",
        ],
        tools: ["Apache Kafka", "Spark Streaming", "Docker"],
        deliverable: "Real-Time Event Ingestion & Streaming Analytics Pipeline",
      },
      {
        moduleNumber: 5,
        title: "Delta Lakehouse Architecture & Production Big Data Capstone",
        topics: [
          "Lakehouse Architecture vs. Data Warehouse vs. Data Lake",
          "Delta Lake Features: ACID Transactions, Time Travel, Schema Enforcement",
          "Data Ingestion, Quality Checks, and Pipeline Automation",
          "Capstone: Production Real-Time Analytics Lakehouse Pipeline",
        ],
        tools: ["Delta Lake", "PySpark", "Docker", "AWS S3"],
        deliverable: "End-to-End Production Real-Time Analytics Lakehouse Pipeline",
      },
    ],
    toolsAndTechnologies: [
      { name: "Apache Spark", category: "Compute", description: "Distributed data processing engine" },
      { name: "Apache Kafka", category: "Streaming", description: "Event streaming platform" },
      { name: "Hadoop HDFS", category: "Storage", description: "Distributed block storage system" },
      { name: "Apache Hive", category: "Data Warehouse", description: "SQL data warehouse software" },
      { name: "PySpark", category: "Programming", description: "Python API for Apache Spark" },
      { name: "Delta Lake", category: "Lakehouse", description: "ACID storage layer over data lakes" },
      { name: "Parquet", category: "Storage Format", description: "Columnar storage format" },
      { name: "Docker", category: "Containers", description: "Containerized cluster deployment" },
    ],
    industryProjects: [
      {
        title: "Real-Time Financial Fraud Detection Streaming Pipeline",
        description: "Build an event-driven architecture streaming financial transactions through Kafka, performing sliding-window aggregations in PySpark.",
        deliverables: [
          "Kafka producer and topic partition configuration",
          "Spark Structured Streaming pipeline with watermarking",
          "Sink to Delta Lake with alert notification triggers",
        ],
        techStack: ["Apache Kafka", "Apache Spark", "PySpark", "Delta Lake", "Docker"],
      },
      {
        title: "High-Scale E-Commerce Clickstream Analytics Warehouse",
        description: "Process raw, unstructured server clickstream logs into structured Apache Hive and Parquet data marts.",
        deliverables: [
          "PySpark log parser and data cleaning pipeline",
          "Partitioned Parquet storage reducing disk space",
          "Analytical HiveQL reporting queries",
        ],
        techStack: ["PySpark", "Apache Hive", "Parquet", "Hadoop HDFS"],
      },
    ],
    careerPaths: [
      {
        role: "Big Data Engineer",
        demand: "Extremely High",
        salaryRange: "₹8 - 24 LPA",
        description: "Build, optimize, and maintain distributed data infrastructure and streaming pipelines.",
      },
      {
        role: "Data Engineer",
        demand: "Very High",
        salaryRange: "₹7 - 22 LPA",
        description: "Design ETL workflows, data warehouse models, and automated data orchestration systems.",
      },
      {
        role: "Spark Developer",
        demand: "Very High",
        salaryRange: "₹8 - 20 LPA",
        description: "Write high-performance distributed Spark jobs and optimize big data query latency.",
      },
      {
        role: "Data Infrastructure Specialist",
        demand: "High",
        salaryRange: "₹10 - 25 LPA",
        description: "Manage distributed Hadoop, Spark, and Kafka clusters at scale.",
      },
    ],
    brochure: {
      title: "Big Data Technologies Official Brochure",
      version: "Version 2026 Edition",
      filename: "TechDenLab_BigData_Brochure.pdf",
      previewPath: "/brochures/big-data/bigdata-v1.pdf",
      downloadPath: "/brochures/big-data.pdf",
      size: "2.0 MB",
      totalModules: "5 Modules (30 Sessions)",
      highlights: [
        "Official 5-Module Big Data & Spark Syllabus",
        "Distributed PySpark, HDFS & Delta Lakehouse Labs",
        "Real-Time Stream Processing with Apache Kafka",
        "Big Data Engineering Career Blueprint",
      ],
    },
    seo: {
      title: "Big Data Technologies Training Program | TechDenLab",
      description: "Master Big Data Engineering, Apache Spark, PySpark, Hadoop, Kafka Event Streaming, Hive, Delta Lake, and scalable enterprise data pipelines.",
      keywords: ["Big Data course", "Apache Spark training", "Kafka streaming course", "Hadoop training", "TechDenLab Big Data"],
    },
    relatedDomainSlugs: ["artificial-intelligence", "dbms", "aws-cloud"],
  },
];

/**
 * Lookup helper: finds a domain by canonical slug or alias
 */
export function getDomainBySlug(slug: string): DomainConfig | undefined {
  const normalized = slug.toLowerCase().trim();
  return domainsData.find(
    (d) => d.slug === normalized || d.aliases.includes(normalized)
  );
}

/**
 * Returns all canonical slugs for static site generation
 */
export function getAllDomainSlugs(): string[] {
  return domainsData.map((d) => d.slug);
}

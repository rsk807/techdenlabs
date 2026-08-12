export interface ExpertiseCard {
  title: string;
  description: string;
  iconName: string; // Store icon name as string, render in component
}

export interface TeamMember {
  name: string;
  designation: string;
  role: string;
  experience?: string;
  expertise: string[];
  description: string;
  image: string;
  linkedin: string;
  objectPosition: string;
  expertiseCards: ExpertiseCard[];
}

export const teamMembers: TeamMember[] = [
  {
    name: "Sushant Kumar",
    designation: "Founder",
    role: "Cybersecurity Engineer • Full Stack Developer • AI Systems Developer",
    expertise: [
      "Cybersecurity",
      "Full Stack Dev",
      "AI Systems Dev",
      "Cloud Security",
      "Digital Forensics",
      "SecOps Strategy",
    ],
    description:
      "Founder of TechDenLab and a Cybersecurity Engineer focused on Artificial Intelligence, Digital Forensics, Cloud Security, and practical education. Passionate about bridging academic foundations with enterprise environments through real-world deployment projects and secure system architectures.",
    image: "/sushant.jpeg",
    linkedin: "https://www.linkedin.com/in/sushant-kumar-csf/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Cyber Security Ops",
        description:
          "Delivering advanced threat intelligence, vulnerability assessment, secure infrastructure design, and proactive defense mechanisms to protect enterprise assets.",
        iconName: "Shield",
      },
      {
        title: "Artificial Intelligence",
        description:
          "Designing scalable AI-powered systems, implementing advanced LLM integrations, and building automated security intelligence for next-generation platforms.",
        iconName: "Brain",
      },
      {
        title: "Digital Forensics",
        description:
          "Conducting complex incident response, malware analysis, and forensic investigations while preserving critical evidence to secure operations against breaches.",
        iconName: "HardDrive",
      },
      {
        title: "Full Stack Engineering",
        description:
          "Architecting responsive, high-performance web architectures with React, Node.js, and secure backend systems for optimal enterprise software scalability.",
        iconName: "Code",
      },
    ],
  },
  {
    name: "Nishant Kumar",
    designation: "Co-Founder",
    role: "Senior Solutions Architect • Senior Pre-Sales Consultant",
    experience: "7+ Years Industry Experience",
    expertise: [
      "Cloud Architecture",
      "DevOps Platforms",
      "Enterprise Infra",
      "Solution Advising",
      "Pre-Sales Consult",
      "Systems Scaling",
    ],
    description:
      "Co-Founder of TechDenLab with extensive industry experience in AWS Cloud Solutions, DevOps platforms, and Enterprise Infrastructure. Dedicated to building outcome-based training systems that equip learners with validated operational skills for real-world enterprise careers.",
    image: "/nishant_new.png",
    linkedin: "https://www.linkedin.com/in/nishant-kumar-59203a77/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Enterprise Architecture",
        description:
          "Designing resilient cloud infrastructure, multi-cloud migrations, and secure system architectures to scale business operations and optimize resource usage.",
        iconName: "Zap",
      },
      {
        title: "Infrastructure Automation",
        description:
          "Deploying automated pipelines using Infrastructure as Code, Kubernetes, and containerization to achieve reliable and highly repeatable delivery workflows.",
        iconName: "ShieldCheck",
      },
      {
        title: "Pre-Sales Advisory",
        description:
          "Translating complex enterprise requirements into technical solutions through consultative design workshops, feasibility studies, and direct customer engagement.",
        iconName: "Award",
      },
      {
        title: "Technical Instruction",
        description:
          "Mentoring teams and learners through hands-on labs in AWS, DevOps, networking, and system operations to build production-ready professional capabilities.",
        iconName: "Users",
      },
    ],
  },
  {
    name: "Chetan Shardul",
    designation: "Co-Founder",
    role: "Cloud Transformation Leader",
    experience: "5+ Years Industry Experience",
    expertise: [
      "Cloud Strategy",
      "Multi-Cloud Ops",
      "VMware Platforms",
      "Nutanix Systems",
      "DevSecOps Pipelines",
      "Data Engineering",
    ],
    description:
      "Cloud Transformation Leader at TechDenLab with extensive expertise in VMware virtualization, Nutanix HCI, and hybrid cloud migrations. Specializing in DevSecOps pipelines and platform engineering to guide organizations through secure enterprise cloud transformation.",
    image: "/chetan_updated.jpeg",
    linkedin: "https://www.linkedin.com/in/chetan-shardul-4702041b3/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Cloud Transformation",
        description:
          "Leading hybrid cloud migrations and infrastructure modernization across AWS, Azure, and GCP to accelerate digitalization and optimize operational costs.",
        iconName: "Server",
      },
      {
        title: "Platform Engineering",
        description:
          "Configuring Kubernetes, VMware, Nutanix, and Red Hat OpenShift environments to build scalable, secure, and highly available internal developer platforms.",
        iconName: "Cloud",
      },
      {
        title: "DevSecOps Integration",
        description:
          "Implementing CI/CD pipelines, Terraform configuration, and Ansible automation with embedded security checks for continuous compliance and fast delivery.",
        iconName: "ShieldCheck",
      },
      {
        title: "Strategic Consulting",
        description:
          "Guiding executive leadership on technology roadmaps, platform modernization, data analytics platforms, and structured risk mitigation plans for growth.",
        iconName: "LineChart",
      },
    ],
  },
  {
    name: "Ruchi Dave",
    designation: "Chief Operating Officer",
    role: "Chief Operating Officer",
    experience: "8+ Years Academic & Industry Experience",
    expertise: [
      "Operations Strategy",
      "Cloud Solutions",
      "Systems Operations",
      "AWS Platform Ops",
      "Program Management",
      "Academic Research",
    ],
    description:
      "Chief Operating Officer of TechDenLab with a background in engineering education and cloud solutions. Specializing in operations management, program delivery, and cloud governance, she coordinates training initiatives to bridge academic learning with enterprise operations.",
    image: "/ruchi_new.png",
    linkedin: "https://www.linkedin.com/in/ruchi-dave-16600a168/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Operations Management",
        description:
          "Directing daily organizational workflows, scaling business operations, and fostering cross-functional alignment to achieve tech deployment and service growth.",
        iconName: "Users",
      },
      {
        title: "Cloud Infrastructure",
        description:
          "Applying AWS Certified Solutions Architect expertise and cloud governance principles to manage cloud deployment, cost optimization, and systems stability.",
        iconName: "Cloud",
      },
      {
        title: "Program Execution",
        description:
          "Managing complex delivery timelines, optimizing resource allocation, and ensuring high-quality control standards across enterprise training engagements.",
        iconName: "ShieldCheck",
      },
      {
        title: "Academic Operations",
        description:
          "Leveraging background in engineering education and research to align enterprise training programs with academic institutions and university curriculums.",
        iconName: "BookOpen",
      },
    ],
  },
];

// Quick lookup for Contact section
export const contactTeamMembers = teamMembers.map(m => ({
  name: m.name,
  designation: m.designation,
  linkedin: m.linkedin,
}));

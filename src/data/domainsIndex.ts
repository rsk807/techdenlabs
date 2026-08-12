/**
 * Lightweight domain index for the home page.
 * Only contains fields needed for the domain cards grid.
 * Avoids importing the full 115KB domains.ts on the home page bundle.
 */
export interface DomainSummary {
  slug: string;
  title: string;
  badge: string;
  description: string;
  iconName: 'Cloud' | 'GitBranch' | 'ShieldAlert' | 'HardDrive' | 'Brain' | 'Network' | 'Database' | 'Cpu' | 'Layers';
  toolPreview: string[]; // First 3 tools only
  toolTotal: number;   // Total tools count
}

export const domainsIndex: DomainSummary[] = [
  {
    "slug": "aws-cloud",
    "title": "AWS Cloud Computing",
    "badge": "Industry-Oriented Training Program",
    "description": "Design, build, and deploy secure, scalable, and fault-tolerant cloud infrastructures on Amazon Web Services (AWS) using industry standard architectures.",
    "iconName": "Cloud",
    "toolPreview": [
      "AWS EC2",
      "AWS S3",
      "AWS VPC"
    ],
    "toolTotal": 10
  },
  {
    "slug": "devops",
    "title": "DevOps Engineering",
    "badge": "Industry-Oriented Training Program",
    "description": "Bridge the gap between development and operations. Automate infrastructure, compile enterprise deployment pipelines, and run self-healing containers at production scale.",
    "iconName": "GitBranch",
    "toolPreview": [
      "Docker",
      "Kubernetes",
      "Terraform"
    ],
    "toolTotal": 10
  },
  {
    "slug": "cyber-security",
    "title": "Cyber Security & SOC Operations",
    "badge": "Industry-Oriented Training Program",
    "description": "Defend digital spaces against malicious threat actors. Learn proactive threat hunting, security operations center (SOC) workflows, and system hardening.",
    "iconName": "ShieldAlert",
    "toolPreview": [
      "Splunk",
      "Wazuh",
      "Wireshark"
    ],
    "toolTotal": 10
  },
  {
    "slug": "digital-forensics",
    "title": "Digital Forensics & Investigation",
    "badge": "Industry-Oriented Training Program",
    "description": "Recover, analyze, and preserve digital evidence. Extract volatile memory, dissect hard disks, and compile forensic timelines for investigations.",
    "iconName": "HardDrive",
    "toolPreview": [
      "Autopsy",
      "FTK Imager",
      "Volatility 3"
    ],
    "toolTotal": 8
  },
  {
    "slug": "artificial-intelligence",
    "title": "AI & Machine Learning",
    "badge": "Industry-Oriented Training Program",
    "description": "Dive into machine learning, automated pipelines, and critical security frameworks for artificial intelligence models.",
    "iconName": "Brain",
    "toolPreview": [
      "Python",
      "PyTorch",
      "Scikit-Learn"
    ],
    "toolTotal": 10
  },
  {
    "slug": "computer-networking",
    "title": "Computer Networks & Infrastructure",
    "badge": "Industry-Oriented Training Program",
    "description": "The foundational bedrock of all computing. Trace packets across protocols, configure switches/routers, and lock down secure firewalls.",
    "iconName": "Network",
    "toolPreview": [
      "Cisco Packet Tracer",
      "GNS3",
      "Wireshark"
    ],
    "toolTotal": 6
  },
  {
    "slug": "dbms",
    "title": "Database Management Systems (DBMS)",
    "badge": "Industry-Oriented Training Program",
    "description": "Learn relational databases, SQL, normalization, transactions, indexing, query optimization and enterprise database design through practical examples and projects.",
    "iconName": "Database",
    "toolPreview": [
      "PostgreSQL",
      "MySQL",
      "pgAdmin"
    ],
    "toolTotal": 6
  },
  {
    "slug": "operating-systems",
    "title": "Operating Systems & Linux Internals",
    "badge": "Industry-Oriented Training Program",
    "description": "Master process scheduling, memory management, synchronization, deadlocks, file systems, Linux internals and operating system concepts essential for software engineers.",
    "iconName": "Cpu",
    "toolPreview": [
      "Linux / Ubuntu",
      "GCC / GDB",
      "POSIX Pthreads"
    ],
    "toolTotal": 6
  },
  {
    "slug": "big-data",
    "title": "Big Data Technologies",
    "badge": "Industry-Oriented Training Program",
    "description": "Understand modern distributed data processing using Hadoop, Spark, Kafka, Hive and scalable data engineering pipelines for enterprise analytics.",
    "iconName": "Layers",
    "toolPreview": [
      "Apache Spark",
      "Apache Kafka",
      "Hadoop HDFS"
    ],
    "toolTotal": 8
  }
];

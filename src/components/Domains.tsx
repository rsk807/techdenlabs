"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, GitBranch, ShieldAlert, HardDrive, Network, Brain, X, CheckCircle, ArrowRight, Database, Cpu, Layers } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";

interface Domain {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  topics: string[];
  outcomes: string[];
}

const domainsList: Domain[] = [
  {
    id: "aws",
    title: "AWS Cloud Computing",
    description: "Master the core services of Amazon Web Services (AWS) to design, build, and deploy secure, scalable, and highly available cloud infrastructures.",
    icon: <Cloud className="w-8 h-8 text-[#2563EB]" />,
    topics: ["EC2", "S3", "IAM", "VPC", "Load Balancers", "Security"],
    outcomes: [
      "Understand cloud infrastructure design and virtual machine configurations.",
      "Deploy secure virtual networks with custom subnets, internet gateways, and routing tables.",
      "Implement industry-grade identity and access policies for cloud resources.",
      "Design elastic load balancing and auto-scaling architectures.",
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    description: "Bridge the gap between development and operations. Automate infrastructure, compile deployment pipelines, and run containers at scale.",
    icon: <GitBranch className="w-8 h-8 text-[#38BDF8]" />,
    topics: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform"],
    outcomes: [
      "Containerize applications and configure microservices architecture.",
      "Orchestrate application scaling and deployments using Kubernetes clusters.",
      "Write declarative Infrastructure as Code using Terraform.",
      "Build modern automated CI/CD pipelines for continuous integration and delivery.",
    ],
  },
  {
    id: "cybersec",
    title: "Cyber Security",
    description: "Defend digital spaces against malicious threat actors. Learn proactive threat hunting, security operations, and system hardening.",
    icon: <ShieldAlert className="w-8 h-8 text-[#2563EB]" />,
    topics: ["SOC", "SIEM", "Threat Hunting", "Incident Response", "Security Fundamentals"],
    outcomes: [
      "Configure Security Information and Event Management (SIEM) consoles.",
      "Analyze event logs to identify, block, and report active network breaches.",
      "Execute incident response playbooks for rapid threat isolation.",
      "Perform vulnerability assessments on enterprise environments.",
    ],
  },
  {
    id: "forensics",
    title: "Digital Forensics",
    description: "Recover, analyze, and preserve digital evidence. Extract volatile memory, dissect hard disks, and compile forensic timelines.",
    icon: <HardDrive className="w-8 h-8 text-[#38BDF8]" />,
    topics: ["Evidence Collection", "Memory Analysis", "Disk Analysis"],
    outcomes: [
      "Ensure chain of custody during evidence acquisition.",
      "Analyze volatile memory captures for malicious running processes.",
      "Extract and reconstruct deleted registry data and directory artifacts.",
      "Compile comprehensive reports for compliance and legal review.",
    ],
  },
  {
    id: "networking",
    title: "Networking",
    description: "The foundation of all computing. Trace packets across standard protocols, configure switches/routers, and lock down secure firewalls.",
    icon: <Network className="w-8 h-8 text-[#2563EB]" />,
    topics: ["OSI", "TCP/IP", "Routing", "Switching", "Firewalls"],
    outcomes: [
      "Differentiate and map protocols across the 7 layers of the OSI model.",
      "Configure local and wide-area routing tables and VLAN segmentation.",
      "Establish access control lists and stateful firewall filtering rules.",
      "Debug networking bottlenecks using packet analyzers (Wireshark).",
    ],
  },
  {
    id: "aiml",
    title: "AI/ML",
    description: "Dive into machine learning, automated pipelines, and critical security frameworks for artificial intelligence models.",
    icon: <Brain className="w-8 h-8 text-[#38BDF8]" />,
    topics: ["Fundamentals", "Automation", "AI Security"],
    outcomes: [
      "Train, validate, and optimize core machine learning models.",
      "Automate data ingestion, model scoring, and endpoint deployment.",
      "Identify model vulnerabilities like data poisoning and prompt injection.",
      "Implement robust security patches for model input validation.",
    ],
  },
  {
    id: "dbms",
    title: "Database Management Systems (DBMS)",
    description: "Learn relational databases, SQL, normalization, transactions, indexing, query optimization and enterprise database design through practical examples and projects.",
    icon: <Database className="w-8 h-8 text-[#2563EB]" />,
    topics: ["SQL", "MySQL", "PostgreSQL", "Database Design", "Transactions", "Query Optimization"],
    outcomes: [
      "Master relational database concepts, SQL queries, and normalization techniques.",
      "Design schemas and deploy databases using MySQL or PostgreSQL.",
      "Implement transactional integrity and concurrency control.",
      "Optimize database performance with indexing and query tuning.",
    ],
  },
  {
    id: "os",
    title: "Operating Systems",
    description: "Master process scheduling, memory management, synchronization, deadlocks, file systems, Linux internals and operating system concepts essential for software engineers.",
    icon: <Cpu className="w-8 h-8 text-[#38BDF8]" />,
    topics: ["Processes", "Threads", "Memory Management", "Scheduling", "Linux", "File Systems"],
    outcomes: [
      "Understand process execution, threads, concurrency, and CPU scheduling.",
      "Implement memory management models and paging/segmentation policies.",
      "Understand system calls, synchronization, and deadlock prevention.",
      "Explore Linux internals, file systems structure, and storage management.",
    ],
  },
  {
    id: "bigdata",
    title: "Big Data Technologies",
    description: "Understand modern distributed data processing using Hadoop, Spark, Kafka, Hive and scalable data engineering pipelines for enterprise analytics.",
    icon: <Layers className="w-8 h-8 text-[#2563EB]" />,
    topics: ["Hadoop", "Spark", "Kafka", "Hive", "Data Engineering", "Distributed Computing"],
    outcomes: [
      "Understand distributed systems architectures and Hadoop Ecosystem.",
      "Build scalable batch and stream processing pipelines with Apache Spark.",
      "Implement event streaming pipelines using Apache Kafka.",
      "Write queries and build analytics tables with Apache Hive.",
    ],
  },
];

export default function Domains() {
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);

  return (
    <section id="domains" className="py-24 bg-transparent text-white relative border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider mb-2">
            Training Curriculums
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Specialized Technology Domains
          </p>
          <p className="mt-4 text-slate-400 font-sans">
            Click on any domain to review key topics, syllabus details, and practical learning outcomes.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domainsList.map((domain) => (
            <motion.div
              key={domain.id}
              onClick={() => setSelectedDomain(domain)}
              className="liquid-glass-card p-8 rounded-2xl cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-slate-850/60 flex items-center justify-center border border-white/5 mb-6 group-hover:bg-slate-800/80 transition-colors">
                  {domain.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {domain.title}
                </h3>
                <p className="text-slate-400 font-sans text-sm leading-relaxed mb-6">
                  {domain.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {domain.topics.slice(0, 3).map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 rounded bg-slate-900/60 border border-white/5 text-xs font-semibold text-slate-350"
                  >
                    {topic}
                  </span>
                ))}
                {domain.topics.length > 3 && (
                  <span className="px-2.5 py-1 rounded bg-slate-900/30 border border-white/5 text-xs font-semibold text-slate-450">
                    +{domain.topics.length - 3} more
                  </span>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-sky group-hover:text-white transition-colors">
                View Learning Outcomes
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedDomain && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDomain(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0b0f19]/95 backdrop-blur-2xl border border-white/10 w-full max-w-2xl rounded-2xl relative overflow-hidden shadow-2xl max-h-[90vh] flex flex-col z-10 text-white"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-800/60 flex items-center justify-center border border-white/5">
                    {selectedDomain.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">
                      {selectedDomain.title}
                    </h3>
                    <span className="text-xs text-accent-sky font-semibold tracking-wider uppercase">
                      Domain Syllabus
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDomain(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content (Scrollable) */}
              <div className="p-6 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Description
                  </h4>
                  <p className="text-slate-300 font-sans text-sm leading-relaxed">
                    {selectedDomain.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Curriculum Topics Covered
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDomain.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1.5 rounded-lg bg-slate-900/60 text-sm font-semibold text-white border border-white/5"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Learning Outcomes
                  </h4>
                  <ul className="space-y-3">
                    {selectedDomain.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3 text-slate-300 text-sm">
                        <CheckCircle className="w-5 h-5 text-accent-sky shrink-0 mt-0.5" />
                        <span className="font-sans leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-6 border-t border-white/5 bg-slate-950/40 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedDomain(null)}
                  className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Close
                </button>
                <a
                  href={isValidSecureUrl(siteConfig.TRAINING_FORM_URL) ? siteConfig.TRAINING_FORM_URL : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSelectedDomain(null)}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold liquid-glass-btn text-white transition-all cursor-pointer inline-flex items-center justify-center"
                >
                  Enquire About Domain
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

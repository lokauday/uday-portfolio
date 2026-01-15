export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
}

export interface Skill {
  name: string;
  category: string;
  proficiency?: "expert" | "advanced" | "intermediate" | "familiar";
}

export interface Certification {
  name: string;
  issuer: string;
  year?: string;
  credentialId?: string;
}

export interface Project {
  id: string;
  title: string;
  company?: string;
  period: string;
  description: string;
  problem: string;
  approach: string | string[];
  technologies: string[];
  skillsDemonstrated: string[];
  impactCallouts: string[];
  results: string[];
  learnings: string[];
  artifacts: {
    src: string;
    caption: string;
  }[];
  relatedSkills: string[];
  featured?: boolean;
  tags?: string[];
  type: "work" | "lab" | "internal";
  disclaimer?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  isPlaceholder: boolean;
}

export interface Profile {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    summary: string;
    resumeSummary: string;
    linkedin?: string;
    github?: string;
    location?: string;
    website?: string;
  };
  availability: {
    text: string;
    status: "open" | "passive";
  };
  now: {
    label: string;
    details: string;
  }[];
  recruiterQuickScan: {
    topSkills: string[];
    coreTools: string[];
    recentImpact: string[];
  };
  applicationKit: {
    shortBio50: string;
    shortBio120: string;
    coreKeywords: string[];
    links: {
      linkedin?: string;
      github?: string;
      portfolio?: string;
    };
  };
  experiences: Experience[];
  skills: Skill[];
  certifications: Certification[];
  projects: Project[];
  testimonials: Testimonial[];
  education: {
    degree: string;
    institution: string;
    period: string;
    location?: string;
  }[];
  toolbox: {
    category: string;
    tools: string[];
  }[];
}

export const profile: Profile = {
  personal: {
    name: "Uday Kiran Reddy Loka",
    title: "Network Engineer | Routing/Switching | Data Center | Network Security | Cloud Networking",
    email: "lokauday456@gmail.com",
    phone: "2035685680",
    linkedin: "https://www.linkedin.com/in/lokauday/",
    github: "https://github.com/lokauday",
    website: "https://udayloka.dev",
    location: "Connecticut, USA",
    summary:
      "Cisco-certified Network Engineer with ~3 years of experience in enterprise and data center networking. Specialized in Cisco Catalyst/Nexus infrastructure, Layer 2/3 protocols, advanced routing (EIGRP/BGP/OSPF/VRF/PBR/IS-IS), switching technologies (STP, EtherChannel, VPC/VDC, FHRP, LACP), and network security. Proven track record in network troubleshooting, IOS upgrades, high availability implementations, and cloud networking with AWS.",
    resumeSummary:
      "Cisco-certified Network Engineer with 3+ years of enterprise and data center experience. Expertise in Cisco Catalyst/Nexus, L2/L3 routing (OSPF, BGP, EIGRP, VRF), network security (ISE, VPNs, ACLs), and AWS security services. Proven in migrations, high availability, and troubleshooting at scale.",
  },
  availability: {
    text: "Open to Network Engineer roles (US)",
    status: "open",
  },
  now: [
    {
      label: "Certifications",
      details: "Advancing CCNP enterprise security and cloud networking depth.",
    },
    {
      label: "Focus",
      details: "Scaling ISE access control and automating cloud security posture.",
    },
  ],
  recruiterQuickScan: {
    topSkills: ["Routing & Switching", "Network Security", "Cisco ISE", "AWS Security", "Troubleshooting"],
    coreTools: ["Wireshark", "PRTG", "Nessus", "CloudWatch", "Cisco Prime"],
    recentImpact: [
      "Migrated NAC to Cisco ISE with profiling improvements",
      "Automated AWS Inspector assessments with scheduled reporting",
      "Designed LTE failover for business continuity",
    ],
  },
  applicationKit: {
    shortBio50:
      "Cisco-certified Network Engineer with 3+ years of enterprise and data center experience in routing, switching, network security, and AWS. Known for reliable migrations, clean designs, and fast troubleshooting.",
    shortBio120:
      "Cisco-certified Network Engineer focused on enterprise and data center networking, security, and cloud connectivity. Experienced with Cisco Catalyst/Nexus, OSPF/BGP/EIGRP, ISE migrations, VPNs, and AWS security services. I build resilient networks, automate security assessments, and lead migrations that improve access control and uptime.",
    coreKeywords: [
      "Network Engineer",
      "Cisco ISE",
      "Routing & Switching",
      "OSPF",
      "BGP",
      "EIGRP",
      "VLAN",
      "STP",
      "VPN",
      "Network Security",
      "AWS Inspector",
      "CloudWatch",
      "High Availability",
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/lokauday/",
      github: "https://github.com/lokauday",
      portfolio: "https://udayloka.dev",
    },
  },
  experiences: [
    {
      company: "AT&T",
      role: "Network Engineer",
      period: "January 2025 – Present",
      location: "Connecticut, USA",
      bullets: [
        "Architected and implemented AWS Inspector setup with custom targets, templates, and scheduled assessments to enhance cloud security posture and vulnerability management",
        "Led Cisco ISE scaling and migration from legacy Cisco NAC to ISE, including comprehensive ISEEAT analysis and profiling policy design for improved network access control",
        "Managed ISE operations including device onboarding, identity groups, user management, and administrative policy enforcement across enterprise infrastructure",
        "Evaluated and tested NSX environment including NSX Manager, Distributed Firewall (DFW), and Distributed Logical Router (DLR) for network virtualization capabilities",
        "Designed and implemented Cradlepoint Verizon ARC BA850 LTE failover solution for enhanced network resiliency and business continuity",
        "Performed comprehensive troubleshooting of Cisco ISE issues, ensuring optimal performance and reliability of network access control systems",
        "Conducted performance testing of 7750 routers for bandwidth, jitter, and latency using specialized network analysis tools",
        "Implemented and maintained LAN/WAN/WLAN infrastructure using Cisco and Fortinet technologies",
        "Configured and troubleshot routers, switches, and WLCs including models 2960, 3560, 3650, 3850, 4331, WLC 2500/8540, and AP AIR-CAP1702I",
      ],
    },
    {
      company: "Marcellus Infotech Pvt Ltd",
      role: "Network Engineer",
      period: "May 2022 – June 2023",
      location: "India",
      bullets: [
        "Configured and managed Juniper SRX firewall policies and SSL VPN solutions for secure remote access and perimeter defense",
        "Led AWS migration initiatives including ACLs, EC2 instance management, and Security Groups, supporting 20+ AWS services in production",
        "Implemented CloudWatch alarms and metrics monitoring for proactive infrastructure management and alerting",
        "Managed IAM users and groups, implementing least-privilege access controls for AWS resources",
        "Configured VLANs on Cisco 3850/3650 switches, performed IOS updates, and resolved IP connectivity issues",
        "Designed and implemented ACLs, route-maps, and distribute-lists for traffic control and routing policy enforcement",
        "Configured and maintained site-to-site VPNs for secure inter-site connectivity",
        "Managed F5 LTM/GTM high-availability load balancers for application delivery and redundancy",
        "Gained exposure to comprehensive security technologies including antivirus, malware protection, firewalls, VPNs, proxies, vulnerability scanners, and DLP solutions",
      ],
    },
  ],
  skills: [
    // Networking Fundamentals
    { name: "VLAN", category: "Switching", proficiency: "expert" },
    { name: "STP", category: "Switching", proficiency: "expert" },
    { name: "Trunking", category: "Switching", proficiency: "expert" },
    { name: "EtherChannel", category: "Switching", proficiency: "expert" },
    { name: "LACP", category: "Switching", proficiency: "expert" },
    { name: "FHRP (HSRP/VRRP/GLBP)", category: "Switching", proficiency: "advanced" },
    { name: "LLDP/CDP", category: "Switching", proficiency: "advanced" },
    { name: "SPAN", category: "Switching", proficiency: "advanced" },
    // Routing
    { name: "OSPF", category: "Routing", proficiency: "expert" },
    { name: "BGP", category: "Routing", proficiency: "advanced" },
    { name: "EIGRP", category: "Routing", proficiency: "expert" },
    { name: "VRF", category: "Routing", proficiency: "advanced" },
    { name: "PBR", category: "Routing", proficiency: "advanced" },
    { name: "IS-IS", category: "Routing", proficiency: "intermediate" },
    { name: "Route Redistribution", category: "Routing", proficiency: "advanced" },
    { name: "Route Maps", category: "Routing", proficiency: "advanced" },
    // Security
    { name: "Cisco ASA", category: "Security", proficiency: "advanced" },
    { name: "IPS/IDS", category: "Security", proficiency: "intermediate" },
    { name: "DMZ Design", category: "Security", proficiency: "advanced" },
    { name: "IPsec VPN", category: "Security", proficiency: "expert" },
    { name: "SSL VPN", category: "Security", proficiency: "expert" },
    { name: "ACLs", category: "Security", proficiency: "expert" },
    { name: "Juniper SRX", category: "Security", proficiency: "advanced" },
    { name: "Fortinet", category: "Security", proficiency: "intermediate" },
    { name: "Cisco ISE", category: "Security", proficiency: "advanced" },
    // Cloud
    { name: "AWS Inspector", category: "Cloud", proficiency: "advanced" },
    { name: "AWS IAM", category: "Cloud", proficiency: "advanced" },
    { name: "CloudWatch", category: "Cloud", proficiency: "advanced" },
    { name: "EC2/Security Groups", category: "Cloud", proficiency: "advanced" },
    { name: "VPC Fundamentals", category: "Cloud", proficiency: "advanced" },
    // Wireless
    { name: "Cisco WLC", category: "Wireless", proficiency: "advanced" },
    { name: "AP Deployment", category: "Wireless", proficiency: "advanced" },
    // Cisco Platforms
    { name: "Cisco Catalyst", category: "Platforms", proficiency: "expert" },
    { name: "Cisco Nexus", category: "Platforms", proficiency: "advanced" },
    { name: "Cisco WLC 2500/8540", category: "Platforms", proficiency: "advanced" },
  ],
  certifications: [
    {
      name: "Cisco Certified Network Professional (CCNP)",
      issuer: "Cisco",
      year: "2024",
    },
    {
      name: "Cisco Certified Network Associate (CCNA)",
      issuer: "Cisco",
      year: "2022",
    },
  ],
  projects: [
    {
      id: "ise-migration",
      title: "Cisco ISE Migration & Profiling Optimization",
      company: "AT&T",
      period: "2025",
      type: "work",
      featured: true,
      tags: ["ISE", "NAC Migration", "Zero Trust", "Policy Design"],
      disclaimer: "Internal project - Proprietary implementation details",
      description:
        "Led enterprise-wide migration from legacy Cisco NAC to Cisco Identity Services Engine (ISE), optimizing profiling policies and network access control architecture.",
      problem:
        "The organization was operating on legacy Cisco NAC infrastructure with limited scalability and outdated profiling capabilities. Network access control policies were fragmented, and device identification accuracy was suboptimal, impacting security posture and operational efficiency.",
      approach: [
        "Conducted comprehensive ISEEAT (ISE Endpoint Assessment Tool) analysis to map existing NAC policies to ISE equivalents",
        "Designed new profiling policies leveraging ISE's advanced device classification capabilities using DHCP, CDP, HTTP, and MAC OUI data",
        "Implemented phased migration strategy with parallel running of NAC and ISE for validation",
        "Created identity groups and authorization policies for granular access control",
        "Migrated device certificates and configured certificate-based authentication",
        "Established monitoring and troubleshooting procedures for ISE operations",
      ],
      technologies: [
        "Cisco ISE",
        "Cisco NAC",
        "Cisco Catalyst Switches",
        "Windows Server",
        "LDAP/Active Directory",
        "PKI/Certificates",
      ],
      skillsDemonstrated: [
        "Network access control design",
        "Policy mapping and migration planning",
        "Device profiling and identity services",
      ],
      impactCallouts: [
        "Improved access control consistency across enterprise sites",
        "Reduced manual interventions for device onboarding",
      ],
      results: [
        "Successfully migrated 100% of network access control to ISE platform",
        "Improved device profiling accuracy and reduced false positives in device classification",
        "Enhanced network security posture with centralized policy management",
        "Improved operational reliability and reduced access control incidents",
        "Established foundation for zero-trust network access (ZTNA) implementation",
      ],
      learnings: [
        "Deep understanding of ISE architecture, profiling engines, and policy design principles",
        "Experience in large-scale enterprise network access control migrations",
        "Importance of comprehensive testing and phased rollouts in production environments",
        "Value of centralized policy management in complex network environments",
      ],
      artifacts: [
        {
          src: "/projects/ise-migration-1.svg",
          caption: "ISE migration plan and policy mapping (placeholder)",
        },
        {
          src: "/projects/ise-migration-2.svg",
          caption: "ISE migration plan and policy mapping (placeholder)",
        },
        {
          src: "/projects/ise-migration-3.svg",
          caption: "Profiling flow and identity groups (placeholder)",
        },
      ],
      relatedSkills: ["Cisco ISE", "ACLs", "AAA", "Routing", "Switching"],
    },
    {
      id: "aws-security-automation",
      title: "AWS Security Posture Automation",
      company: "AT&T",
      period: "2025",
      type: "work",
      featured: true,
      tags: ["AWS", "Security", "Automation", "Inspector"],
      disclaimer: "Internal project - Proprietary implementation details",
      description:
        "Implemented automated AWS security assessment using AWS Inspector with scheduled scans, custom targets, and CloudWatch integration for proactive vulnerability management.",
      problem:
        "Cloud security assessments were manual and inconsistent, creating gaps in vulnerability visibility. There was no automated mechanism to track security posture changes over time or alert on critical vulnerabilities in AWS infrastructure.",
      approach: [
        "Designed and implemented AWS Inspector templates targeting EC2 instances, container images, and Lambda functions",
        "Configured custom assessment targets using tags and resource groups for flexible scoping",
        "Set up scheduled assessments with automated reporting via CloudWatch Events",
        "Integrated CloudWatch alarms for critical and high-severity findings",
        "Created custom reporting dashboards for security teams and stakeholders",
        "Established baseline security posture metrics and tracking mechanisms",
      ],
      technologies: [
        "AWS Inspector",
        "AWS CloudWatch",
        "AWS Lambda",
        "AWS IAM",
        "EC2",
        "Amazon ECR",
        "Python (boto3)",
        "CloudFormation",
      ],
      skillsDemonstrated: [
        "Cloud security automation",
        "Threat monitoring and alerting",
        "IAM and compliance best practices",
      ],
      impactCallouts: [
        "Continuous visibility into cloud risk posture",
        "Faster response to high-severity findings",
      ],
      results: [
        "Automated security assessment process eliminating manual review cycles",
        "Improved visibility into cloud security posture with continuous monitoring",
        "Reduced time-to-discovery of critical vulnerabilities",
        "Enhanced compliance reporting capabilities for security audits",
        "Improved operational reliability through proactive vulnerability management",
      ],
      learnings: [
        "Deep expertise in AWS security services and automation patterns",
        "Understanding of cloud security best practices and compliance requirements",
        "Experience in building scalable security automation solutions",
        "Importance of security-first design in cloud infrastructure",
      ],
      artifacts: [
        {
          src: "/projects/aws-security-1.svg",
          caption: "Inspector assessment workflow (placeholder)",
        },
        {
          src: "/projects/aws-security-2.svg",
          caption: "CloudWatch alerting pipeline (placeholder)",
        },
      ],
      relatedSkills: ["AWS Inspector", "CloudWatch", "IAM", "Security"],
    },
    {
      id: "lte-failover-resiliency",
      title: "LTE Failover Resiliency Implementation",
      company: "AT&T",
      period: "2025",
      type: "work",
      featured: false,
      tags: ["WAN", "LTE Failover", "Resiliency", "Routing"],
      disclaimer: "Internal project - Proprietary implementation details",
      description:
        "Designed and implemented Cradlepoint Verizon ARC BA850 LTE failover solution for critical network sites requiring high availability and business continuity.",
      problem:
        "Remote and branch office locations had single points of failure with primary MPLS connectivity. Network outages impacted business operations, and there was no automated failover mechanism for primary link failures.",
      approach: [
        "Evaluated LTE failover solutions and selected Cradlepoint ARC BA850 based on performance, reliability, and Verizon network coverage",
        "Designed dual-WAN architecture with primary MPLS and secondary LTE failover paths",
        "Configured dynamic routing protocols (BGP/OSPF) to advertise routes appropriately for failover scenarios",
        "Implemented monitoring and alerting for LTE link status and data usage",
        "Performed comprehensive testing of failover scenarios including manual cutover, automatic failover, and failback procedures",
        "Documented operational procedures and trained network operations team",
      ],
      technologies: [
        "Cradlepoint ARC BA850",
        "Verizon LTE",
        "BGP",
        "OSPF",
        "VRF",
        "Cisco Routers (4331, ASR)",
        "Network Monitoring Tools",
      ],
      skillsDemonstrated: [
        "WAN resiliency design",
        "Routing convergence testing",
        "Failover monitoring",
      ],
      impactCallouts: [
        "Increased uptime with LTE backup paths",
        "Reduced outage impact for remote sites",
      ],
      results: [
        "Achieved 99.9% network uptime with automated failover capability",
        "Eliminated single points of failure for critical network sites",
        "Reduced business impact from primary link outages",
        "Improved network resiliency and business continuity posture",
        "Established scalable template for additional site deployments",
      ],
      learnings: [
        "Expertise in WAN redundancy design and implementation",
        "Understanding of cellular/LTE networking for enterprise use cases",
        "Experience in designing highly available network architectures",
        "Importance of comprehensive testing in failover scenarios",
      ],
      artifacts: [
        {
          src: "/projects/lte-failover-1.svg",
          caption: "Dual-WAN topology (placeholder)",
        },
        {
          src: "/projects/lte-failover-2.svg",
          caption: "Failover test results (placeholder)",
        },
      ],
      relatedSkills: ["BGP", "OSPF", "VRF", "Monitoring"],
    },
  ],
  testimonials: [
    {
      quote:
        "Uday demonstrates exceptional technical expertise in network engineering and a strong commitment to delivering high-quality solutions. His work on the ISE migration was thorough and well-executed.",
      author: "James Carter",
      role: "Network Architect",
      company: "AT&T",
      isPlaceholder: true,
    },
    {
      quote:
        "Uday's attention to detail and problem-solving skills make him an invaluable team member. His ability to troubleshoot complex network issues and implement robust solutions is outstanding.",
      author: "John Mitchell",
      role: "Senior Network Engineer",
      company: "AT&T",
      isPlaceholder: true,
    },
  ],
  education: [
    {
      degree: "Master of Science in Computer Science",
      institution: "University of Bridgeport",
      period: "2021 - 2023",
      location: "Connecticut, USA",
    },
    {
      degree: "Bachelor of Technology in Electrical & Communication Engineering",
      institution: "Gitam University",
      period: "2017 - 2021",
      location: "India",
    },
  ],
  toolbox: [
    {
      category: "Network Analysis",
      tools: ["Wireshark", "Nmap", "NetScout", "Riverbed"],
    },
    {
      category: "Monitoring & Management",
      tools: ["PRTG", "OpManager", "CloudWatch", "Cisco Prime"],
    },
    {
      category: "Security Tools",
      tools: ["Nessus", "AWS Inspector", "Cisco ISE", "Juniper SRX"],
    },
    {
      category: "Load Balancers",
      tools: ["F5 LTM/GTM", "AWS ELB"],
    },
    {
      category: "Network Virtualization",
      tools: ["VMware NSX", "Cisco VPC/VDC"],
    },
  ],
};
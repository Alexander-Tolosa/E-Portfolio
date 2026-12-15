export interface Project {
  id: string;
  title: string;
  category: string;
  domain?: string;
  shortDescription: string;
  description: string;
  role: string;
  timeline: string;
  client: string;
  techStack: string[];
  challenges: string;
  solutions: string;
  results: string;
  image: string; // URL or placeholder path
  secondaryImage?: string;
  images?: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Own side project; listed separately on /projects. */
  personal?: boolean;
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number; icon: string }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  logo?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string[];
  logo?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  logo?: string;
  description: string[];
}

export interface Affiliation {
  id: string;
  name: string;
  role: string;
  category: string;
  logo: string;
  url?: string;
  period?: string;
  location?: string;
}

export interface Hackathon {
  id: string;
  event: string;
  dates: string;
  year: string;
  location?: string;
  organizer?: string;
  format?: string;
  team?: string;
  result?: string;
  note?: string;
  project: {
    name: string;
    summary?: string;
    problem?: string;
    solution?: string;
    stack?: string[];
    highlights?: string[];
    features?: string[];
    repo?: string;
    /** Demo video. */
    demo?: string;
    /** Deployed app. */
    live?: string;
  };
  photos: { src: string; alt: string; caption: string; width: number; height: number }[];
}

export interface PortfolioContent {
  personalInfo: {
    name: string;
    fullName: string;
    title: string;
    subTitle: string;
    bio: string;
    avatarUrl: string;
    formalAvatarUrl?: string;
    hoverAvatarUrl?: string;
    resumeUrl: string;
    socials: {
      github: string;
      linkedin: string;
      email: string;
      instagram: string;
      facebook: string;
    };
  };
  skills: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  affiliations: Affiliation[];
  hackathons: Hackathon[];
}

export const content: PortfolioContent = {
  personalInfo: {
    name: "Alexander Tolosa",
    fullName: "Alexander Michael Tolosa",
    title: "Front-End Developer",
    subTitle: "Crafting Premium Digital Experiences & Robust Backends",
    bio: "A highly dedicated and detail-oriented Software Engineer specializing in building full-stack web applications. I turn complex logic and requirements into clean, elegant, and performant code, with an emphasis on fluid animations and responsive layout design.",
    avatarUrl: "/assets/images/formal_avatar.png",
    formalAvatarUrl: "/assets/images/formal_avatar.png",
    hoverAvatarUrl: "/assets/images/hover_avatar.png",
    resumeUrl: "/resume.pdf",
    socials: {
      github: "https://github.com/Alexander-Tolosa",
      linkedin: "https://www.linkedin.com/in/alexander-michael-tolosa-a598b93b3/",
      email: "mailto:alexandertolosa45@gmail.com",
      instagram: "https://www.instagram.com/lex.zuhnder/",
      facebook: "https://www.facebook.com/alexandermichaelstolosa11",
    },
  },
  skills: [
    {
      name: "Frontend",
      skills: [
        { name: "TypeScript", level: 100, icon: "" },
        { name: "JavaScript", level: 100, icon: "" },
        { name: "HTML5", level: 100, icon: "" },
        { name: "CSS3", level: 100, icon: "" },
        { name: "React", level: 100, icon: "" },
        { name: "Next.js", level: 100, icon: "" },
        { name: "Vite", level: 100, icon: "" },
        { name: "Tailwind CSS", level: 100, icon: "" },
        { name: "Shadcn UI", level: 100, icon: "" },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js", level: 100, icon: "" },
        { name: "Spring Boot", level: 100, icon: "" },
        { name: "Python", level: 100, icon: "" },
        { name: "Java", level: 100, icon: "" },
        { name: "PostgreSQL", level: 100, icon: "" },
        { name: "MySQL", level: 100, icon: "" },
        { name: "Supabase", level: 100, icon: "" },
      ],
    },
    {
      name: "Devops & Cloud",
      skills: [
        { name: "Vercel", level: 100, icon: "" },
        { name: "GitHub Actions", level: 100, icon: "" },
      ],
    },
    {
      name: "AI & Machine Learning",
      skills: [
        { name: "Claude Code", level: 100, icon: "" },
        { name: "Meta Model", level: 100, icon: "" },
        { name: "Antigravity", level: 100, icon: "" },
      ],
    },
    {
      name: "Security & Identity",
      skills: [
        { name: "Supabase Auth", level: 100, icon: "" },
        { name: "JWT", level: 100, icon: "" },
        { name: "OAuth", level: 100, icon: "" },
      ],
    },
    {
      name: "CMS & No-Code",
      skills: [
        { name: "Canva", level: 100, icon: "" },
        { name: "WordPress", level: 100, icon: "" },
        { name: "Figma", level: 100, icon: "" },
      ],
    },
    {
      name: "Developer Tools",
      skills: [
        { name: "VS Code", level: 100, icon: "" },
        { name: "Git", level: 100, icon: "" },
        { name: "GitHub", level: 100, icon: "" },
        { name: "Cursor", level: 100, icon: "" },
        { name: "Cisco Packet Tracer", level: 100, icon: "" },
        { name: "Discord", level: 100, icon: "" },
        { name: "Teams", level: 100, icon: "" },
        { name: "Viber", level: 100, icon: "" },
      ],
    },
  ],
  projects: [
    {
      id: "takda",
      title: "Takda",
      domain: "takda-iloilo.vercel.app",
      category: "Civic Tech Reporting App",
      shortDescription: "A public response clock for civic reports in Iloilo City. Residents file a problem with a map pin and a photo, and the clock stops only with proof.",
      description: "Takda is a public response clock for civic reports in Iloilo City. Residents file a problem such as a pothole, broken streetlight, drainage issue, garbage, electrical hazard or water leak in about 30 seconds, with no account, by placing a pin on the map and adding a photo. Every report gets a clock, and the clock stops only when the responsible office shows before and after proof. A public board shows every report on a map and in a list, filtered by barangay and status, and each office has a dashboard to acknowledge and close reports. Built for the Smart Cities and Civic Tech track of Code 99: CSS Hackathon 2027.",
      role: "Lead Developer",
      timeline: "2026",
      client: "Code 99: CSS Hackathon 2027, Central Philippine University (team Lrak 5.2)",
      techStack: ["Next.js", "Supabase", "PostGIS", "Leaflet", "OpenStreetMap"],
      challenges: "When residents report a civic problem, they cannot see how long it has waited or whether the responsible office dealt with it.",
      solutions: "I was the Lead Developer on Takda for team Lrak 5.2. I owned the database schema and row level security, the response clock and status rules, duplicate merging, spam limits, deployment and code review.",
      results: "Placed 6th among 24 participants at Code 99: CSS Hackathon 2027. The app is live and the code is public.",
      image: "/assets/images/takda_board.webp",
      images: ["/assets/images/takda_board.webp", "/assets/images/takda_landing.webp", "/assets/images/takda_report.webp", "/assets/images/takda_dashboard.webp"],
      liveUrl: "https://takda-iloilo.vercel.app/",
      githubUrl: "https://github.com/Alexander-Tolosa/Takda",
    },
    {
      id: "basa",
      title: "Basa",
      domain: "github.com/Tways-study/Basa",
      category: "AI Document Digitization",
      shortDescription: "A mobile web app that turns a photographed paper chart into a digital record. Two independent Meta models read it, and a person confirms every value they disagree on.",
      description: "Basa is a mobile web app for clinics that still keep charts on paper. Staff photograph a chart, and two independent Meta models (Muse Spark and Muse Spark Open) each read every region of it. Every value stays traceable to its source region, and a cited summary and a printed patient copy come out at the end. Built for the Meta Global AI Developer Hackathon.",
      role: "Front-End Developer",
      timeline: "2026",
      client: "Meta Global AI Developer Hackathon (Meta & Cerebral Valley)",
      techStack: ["Muse Spark", "Muse Spark Open", "Meta AI", "SAM", "Baseten", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "GSAP", "Supabase", "Zod", "IndexedDB"],
      challenges: "Many clinics still keep charts on paper, and typing them in is slow. Plain OCR can misread a smudged 7.2 as 1.2 without any sign it is unsure. In a medical record, a confident wrong number is worse than a blank.",
      solutions: "I was the front-end developer on Basa. I built the capture screen where staff photograph a chart, the outbox that saves photos on the device and syncs them by itself, and the review screen that shows each chart region with its box overlay beside the readings.",
      results: "Two independent readers check every region of a chart, a person settles each disagreement, and every value traces back to its source region. The app produces a cited summary and a printed patient copy, and keeps working without a connection.",
      image: "/assets/hackathons/basa-app.webp",
      images: ["/assets/hackathons/basa-app.webp"],
      githubUrl: "https://github.com/Tways-study/Basa",
    },
    {
      id: "gilayon",
      title: "Gilayon",
      domain: "github.com/Alexander-Tolosa/Gilayon",
      category: "Clinic Management System",
      shortDescription: "A clinic system that keeps one patient record from check-in to prescription, even offline.",
      description: "Gilayon covers the HMO-clinic flow from the concept document: verified check-in, priority queue, patient registry, append-only consultations, e-signed prescriptions and medical certificates, void and reissue, a daily report, an audit trail, scans of old paper folders (photographed forms read by local OCR, checked by a person before saving), and offline mode.",
      role: "Front-End Developer & UI/UX Designer",
      timeline: "2026",
      client: "HackIloilo 2026 (Team KasCoders)",
      techStack: ["Tesseract OCR", "Qwen2.5-VL 3B"],
      challenges: "HMO clinics lose time every day to misfiled paper folders, buried allergy histories, handwritten prescriptions, and manual end-of-day tallies.",
      solutions: "I designed the UI/UX for Gilayon and built its front end: the screens the receptionist, nurse and doctor use as one patient visit moves from check-in to prescription.",
      results: "Top 8 Finalist at HackIloilo 2026, my first hackathon.",
      image: "/assets/images/gilayon_screen.webp",
      images: ["/assets/images/gilayon_screen.webp"],
      githubUrl: "https://github.com/Alexander-Tolosa/Gilayon",
    },
    {
      id: "itsa-website",
      title: "ITSA Website",
      domain: "itsa-website-psi.vercel.app",
      category: "Organization Website",
      shortDescription: "The official website of the Information Technology Student Association at the University of San Agustin, with news, events, officers and community FAQs.",
      description: "The public website of the Information Technology Student Association (ITSA) at the University of San Agustin. It introduces the association and its mission, and brings its news, upcoming events, officer profiles, student projects and membership questions into one place.",
      role: "Web Developer",
      timeline: "2026",
      client: "Information Technology Student Association, University of San Agustin",
      techStack: ["Next.js", "Vercel"],
      challenges: "A student organization needs one public place for its news, events, officers and membership questions, so students and partners do not have to piece it together from social media posts.",
      solutions: "I was a web developer on the ITSA website. I worked on the pages that present the association: the home page with its mission, partners and Project of the Month link, and the news, events, officers, projects and community FAQ pages.",
      results: "The site is live and gives ITSA a public home for its news, events, officers and community questions.",
      image: "/assets/images/itsa_website.webp",
      images: ["/assets/images/itsa_website.webp"],
      liveUrl: "https://itsa-website-psi.vercel.app",
    },
    {
      id: "pharmatrack",
      title: "PharmaTrack",
      category: "Attendance Monitoring System",
      shortDescription: "A QR-based attendance tracking and management system for the University of San Agustin College of Pharmacy. Gives facilitators real-time scan metrics.",
      description: "PharmaTrack is a high-performance attendance monitoring and management system designed for the College of Pharmacy. It features QR-based student check-in, automatic presence status derivation based on customizable event time windows, and robust administrative dashboards for facilitators to view and export analytics.",
      role: "Front-End Developer & UI/UX Designer",
      timeline: "2026",
      client: "University of San Agustin, Pharmacy Department",
      techStack: ["Next.js", "Supabase", "TypeScript", "Zod", "Vitest", "Nodemailer", "Redis", "Tailwind CSS", "IndexedDB"],
      challenges: "Ensuring scanning facilitators can record student check-ins at venues with poor network connectivity without losing original scan timestamps or producing double check-in states.",
      solutions: "I built the facilitator dashboard. Facilitators use it to create events and set the time windows that decide whether a student counts as present, follow scan metrics as check-ins come in, and export attendance as Excel or PDF reports. I also designed the UI/UX for the whole system, from the student check-in flow to the scanner and the dashboard, and made each screen responsive so it works on both phones and desktops.",
      results: "Eliminated manual roll-call overhead, automated email alerts for absence, and generated accurate Excel/PDF reports, successfully serving the department's student body.",
      image: "/assets/images/pharmatrack_dashboard.jpg",
      images: [
        "/assets/images/pharmatrack_dashboard.jpg",
        "/assets/images/pharmatrack_landing.webp"
      ],
    },
    {
      id: "silim-cafe",
      personal: true,
      title: "Silim Café",
      category: "E-Commerce",
      shortDescription: "A comprehensive digital ecosystem for a specialty coffee shop with interactive signature menu showcase, localized map routing, and delivery integrations.",
      description: "Silim Café is a web application designed as a virtual storefront for a local specialty coffee shop with an interactive signature menu showcase, localized map routing, and authentic customer testimonials. It seamlessly bridges user engagement with utility by offering direct social media integration and a dedicated checkout funnel via its official Foodpanda delivery partnership.",
      role: "Front-End Dev & Design",
      timeline: "2026",
      client: "Silim Cafe Co.",
      techStack: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
      challenges: "Integrating a conversational chatbot helper that updates users dynamically on open and close hours, store location, menu items and third party app.",
      solutions: "I Created this app to ensure the customers able to find out their business and a API connected to enable third party app directly into a foodapp delivery.",
      results: "Because the café is located at the end of a quiet street away from high foot traffic, the website acts as its digital storefront.",
      image: "/assets/images/silim_cafe_menu.webp",
      images: [
        "/assets/images/silim_cafe_menu.webp",
        "/assets/images/silim_cafe_hero.webp",
        "/assets/images/silim_cafe_releases.webp"
      ],
    },
  ],
  experiences: [
    {
      id: "exp-1",
      role: "Front-End Developer",
      company: "Cascade Development Group (CDG)",
      location: "Iloilo City, Philippines",
      period: "2026 – Present",
      logo: "/assets/images/cdg_emblem.png",
      description: [
        "IT solutions startup delivering web development, database architecture, and technical consulting to clients across the Visayas, collaborating with a team across the full business lifecycle from scoping to deployment.",
        "Designed and built clean, modular front-end architectures using React, Next.js, and TypeScript, delivering accessible and high-performance web interfaces."
      ],
    },
    {
      id: "exp-2",
      role: "Front-End Developer & UI/UX Design",
      company: "PharmaTrack — University of San Agustin",
      location: "Iloilo City, Philippines",
      period: "2026",
      logo: "/assets/images/usa_logo.png",
      description: [
        "Designed the user experience from scratch, mapping out intuitive dashboard layouts, and translated those high-fidelity designs into a responsive frontend for pharmacy student attendance monitoring.",
        "Focused on state management and building clean, accessible UI components with offline-first check-in capabilities."
      ],
    },
    {
      id: "exp-itsa",
      role: "Front-End Developer",
      company: "Information Technology Student Association (ITSA)",
      location: "Iloilo City, Philippines",
      period: "2026 – 2027",
      logo: "/assets/images/itsa_emblem.png",
      description: [
        "The official academic association cultivates technical excellence, software craft, and a vibrant student developer network ready to lead."
      ],
    },
    {
      id: "exp-ads",
      role: "Developer",
      company: "Augustinian Developers Society (ADS)",
      location: "Iloilo City, Philippines",
      period: "2026 – 2027",
      logo: "/assets/images/ads_emblem.png",
      description: [
        "Founded in 2021 as a Google Developer Student Club, we have evolved into an independent, award-winning movement. The Augustinian Developer Society unites diverse minds to build real-world solutions, drive grassroots tech outreach, and create technology that truly matter."
      ],
    },
    {
      id: "exp-3",
      role: "Graphic Designer",
      company: "CAS (College of Arts & Sciences Organization)",
      location: "Iloilo City, Philippines",
      period: "2024 – Present",
      logo: "/assets/images/usa_logo.png",
      description: [
        "Designed promotional graphic media, digital branding, and organizational layouts for student activities and departmental announcements."
      ],
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Science in Information Technology",
      institution: "University of San Agustin",
      location: "Iloilo, Philippines",
      period: "2024 - Present",
      logo: "/assets/images/usa_logo.png",
      description: [
        "College - Third Year",
        "Graphic Designer — CAS (College of Arts & Sciences Organization)"
      ],
    },
    {
      id: "edu-2",
      degree: "Senior High School",
      institution: "University of San Agustin Main",
      location: "Iloilo, Philippines",
      period: "Sept 2023 - May 2024",
      logo: "/assets/images/usa_logo.png",
      description: [
        "SHS Grade 11 - Grade 12"
      ],
    },
    {
      id: "edu-3",
      degree: "Junior High School",
      institution: "BED University of San Agustin",
      location: "Iloilo, Philippines",
      period: "Sept 2019 - May 2022",
      logo: "/assets/images/usa_logo.png",
      description: [
        "Grade 8 - Grade 10"
      ],
    }
  ],
  certifications: [
    {
      id: "cert-14",
      title: "Certificate of Completion: Claude Code In Action",
      issuer: "Anthropic",
      date: "Nov 2026",
      credentialUrl: "https://verify.skilljar.com/c/id5rn4emyrjv",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    },
    {
      id: "cert-13",
      title: "Generative AI Foundational Certificate Course",
      issuer: "Udemy",
      date: "Nov 2026",
      credentialUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-2fe2782d-892e-46e9-bee2-9d9f482cb24a.jpg",
      logo: "/assets/images/udemy_logo.png",
      description: []
    },
    {
      id: "cert-12",
      title: "Leadership for Successful Project Management and Delivery",
      issuer: "Udemy",
      date: "Nov 2026",
      credentialUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-d3c7f833-a2e4-4cc6-9cff-4629c4a0f81d.jpg",
      logo: "/assets/images/udemy_logo.png",
      description: []
    },
    {
      id: "cert-11",
      title: "Backlog Management + Agile Product Backlog + Backlog Refinement",
      issuer: "Udemy",
      date: "Nov 2026",
      credentialUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-f0d9a1a1-f371-4a5f-a0b4-10aa31577dff.jpg",
      logo: "/assets/images/udemy_logo.png",
      description: []
    },
    {
      id: "cert-10",
      title: "Certificate of Completion: Introduction to Claude Cowork",
      issuer: "Anthropic",
      date: "Nov 2026",
      credentialUrl: "https://verify.skilljar.com/c/u6787o2r2kui",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    },
    {
      id: "cert-9",
      title: "Certificate of Completion: Claude Code 101",
      issuer: "Anthropic",
      date: "Oct 2026",
      credentialUrl: "https://verify.skilljar.com/c/pf2mhxq23egn",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    },
    {
      id: "cert-8",
      title: "Getting Started with Cisco Packet Tracer",
      issuer: "Cisco Networking Academy",
      date: "Aug 2026",
      credentialUrl: "https://www.netacad.com/certificates/?issuanceId=3d36bbef-1d4f-422f-941b-b394427715b6",
      logo: "/assets/images/cisco_logo.png",
      description: []
    },
    {
      id: "cert-7",
      title: "Developing Designs for User Experience",
      issuer: "e-TESDA (Technical Education & Skills Development Authority)",
      date: "Aug 2026",
      credentialUrl: "https://e-tesda.gov.ph/mod/customcert/view.php?id=63484&downloadown=1",
      logo: "/assets/images/tesda_seal.png",
      description: []
    },
    {
      id: "cert-6",
      title: "Developing Designs for User Interface",
      issuer: "e-TESDA (Technical Education & Skills Development Authority)",
      date: "Jul 2026",
      credentialUrl: "https://e-tesda.gov.ph/mod/customcert/view.php?id=63485&downloadown=1",
      logo: "/assets/images/tesda_seal.png",
      description: []
    },
    {
      id: "cert-4",
      title: "AWS AI & ML Scholars - 2026 Challenge Completion",
      issuer: "Udacity",
      date: "Mar 2026",
      credentialUrl: "https://www.udacity.com/certificate/e/0d3421a6-2cb9-11f1-a14f-875e605f5b98",
      logo: "/assets/images/udacity_logo.png",
      description: []
    },
    {
      id: "cert-1",
      title: "Certificate of Completion: AI Fluency Framework & Foundations",
      issuer: "Anthropic",
      date: "Jul 2026",
      credentialUrl: "https://verify.skilljar.com/c/xapqd4xsgmxf",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    },
    {
      id: "cert-5",
      title: "Certificate of Completion: AI Capabilities and Limitations",
      issuer: "Anthropic",
      date: "Jul 2026",
      credentialUrl: "https://verify.skilljar.com/c/9wzioy8w7xjs",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    },
    {
      id: "cert-3",
      title: "Certificate of Completion: Claude 101",
      issuer: "Anthropic",
      date: "Jun 2026",
      credentialUrl: "https://verify.skilljar.com/c/7i8zf7mmfpvb",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    },
    {
      id: "cert-2",
      title: "Certificate of Completion: AI Fluency for Students",
      issuer: "Anthropic",
      date: "Jun 2026",
      credentialUrl: "https://verify.skilljar.com/c/7nc4w3u543cx",
      logo: "/assets/images/anthropic_logo.png",
      description: []
    }
  ],
  affiliations: [
    {
      id: "cdg",
      name: "Cascade Development Group (CDG)",
      role: "Front-End Developer",
      category: "IT solutions startup",
      period: "2026 – Present",
      location: "Iloilo City, Philippines",
      logo: "/assets/images/cdg_emblem.png",
      url: "https://cdg-official.vercel.app",
    },
    {
      id: "itsa",
      name: "ITSA",
      role: "Member & Web Developer",
      category: "IT School Organization, University of San Agustin",
      period: "2024 – Present",
      location: "Iloilo City, Philippines",
      logo: "/assets/images/itsa_emblem.png",
      url: "https://itsa-website-psi.vercel.app",
    },
    {
      id: "ads",
      name: "Augustinian Developer Society (ADS)",
      role: "Developer",
      category: "University-wide school organization, University of San Agustin",
      period: "2024 – Present",
      location: "Iloilo City, Philippines",
      logo: "/assets/images/ads_emblem.png",
      url: "/affiliations",
    },
  ],
  hackathons: [
    {
      id: "code99-2026",
      event: "Code 99: CSS Hackathon 2027",
      dates: "Dec 12",
      year: "2026",
      location: "Central Philippine University, Iloilo City",
      team: "Lrak 5.2",
      result: "6th of 24",
      project: {
        name: "Takda",
        summary:
          "Placed 6th among 24 participants. Lead Developer for team Lrak 5.2 at Central Philippine University, and helped build the app. Takda is a public response clock for civic reports in Iloilo City: residents file a problem with a map pin and a photo, and the clock stops only when the responsible office shows before and after proof. Smart Cities and Civic Tech track. Next.js, Supabase and PostGIS.",
        repo: "https://github.com/Alexander-Tolosa/Takda",
        live: "https://takda-iloilo.vercel.app/",
      },
      photos: [
        {
          src: "/assets/hackathons/code99-2026-pitch.webp",
          alt: "Team Lrak 5.2 presenting Takda's map of civic reports on a large screen at Code 99",
          caption: "Pitching Takda at Code 99",
          width: 1600,
          height: 900,
        },
        {
          src: "/assets/hackathons/code99-2026-certificate.webp",
          alt: "Lrak 5.2 certificate of recognition from Code99: CSS surrounded by the team's name badges",
          caption: "Certificate and team badges",
          width: 1600,
          height: 1200,
        },
      ],
    },
    {
      id: "meta-global-ai-2026",
      event: "Meta Global AI Developer Hackathon",
      dates: "Oct 27 – Nov 5",
      year: "2026",
      organizer: "Meta & Cerebral Valley",
      format: "Global online",
      project: {
        name: "Basa (Meta Model Integrations)",
        summary:
          "Frontend of a three-person team from Cascade Development Group, Startup track. I built the two-reader pipeline, the review screen, and the database and security. Two independent AI readers read every region of a photographed clinic chart, every disagreement is flagged, and a person settles each one against the original ink. On 12 synthetic charts it left 3 wrong values versus 4 for a single read, within run-to-run noise: the value is visible doubt, not higher accuracy.",
        problem:
          "Many clinics still keep charts on paper, and typing them in is slow. Plain OCR can misread a smudged 7.2 as 1.2 without any sign it is unsure. In a medical record, a confident wrong number is worse than a blank.",
        solution:
          "Basa is a mobile web app. Staff photograph a paper chart, and two independent Meta models (Muse Spark and Muse Spark Open) each read every region of it. Where the two readings disagree, a person looks at the original handwriting beside both readings and confirms the value. Nothing is preselected for a flagged field. It also works offline, since photos save on the device and sync later. Every value stays traceable to its source region, and a cited summary and a printed patient copy come out at the end.",
        stack: [
          "Muse Spark",
          "Muse Spark Open",
          "Meta AI",
          "SAM",
          "Baseten",
          "Next.js 16",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "GSAP",
          "Supabase",
          "Zod",
          "IndexedDB",
        ],
        repo: "https://github.com/Tways-study/Basa",
        demo: "https://www.youtube.com/watch?v=GeHYyyXgYZU",
      },
      photos: [
        {
          src: "/assets/hackathons/basa-app.webp",
          alt: "Basa's photograph-a-chart screen beside a sample chart with numbered regions the two readers checked",
          caption: "Basa: photograph a chart, then confirm every flagged value",
          width: 1901,
          height: 899,
        },
      ],
    },
    {
      id: "hackiloilo-2026",
      event: "HackIloilo 2026",
      dates: "Oct 14–16",
      year: "2026",
      location: "Regional iHub, ISAT U, Iloilo",
      team: "KasCoders",
      result: "Top 8 Finalist",
      note: "First hackathon",
      project: {
        name: "Gilayon",
        summary:
          "Top 8 of 42 teams across Iloilo Province. Frontend and UI/UX for team KasCoders at the 2026 Iloilo Province Startup Hackathon. In 72 hours we built a digital clinic records system that turns paper folders into structured records, with AI-assisted ingestion of handwritten records and offline-first support for rural clinics. Next.js and PostgreSQL.",
        problem:
          "HMO clinics lose time every day to misfiled paper folders, buried allergy histories, handwritten prescriptions, and manual end-of-day tallies.",
        solution:
          "One visit connects the receptionist, nurse and doctor. Notes, prescriptions and scans save locally before syncing to the clinic server, local AI digitizes old paper folders offline, and wrong entries are corrected or voided, never deleted.",
        stack: ["Tesseract OCR", "Qwen2.5-VL 3B"],
        highlights: ["Verified check-in", "Priority queue", "E-signed prescriptions", "Offline mode"],
        features: [
          "Verified check-in",
          "Priority queue",
          "Patient registry",
          "Append-only consultations",
          "E-signed prescriptions & medical certificates",
          "Void and reissue",
          "Daily report",
          "Audit trail",
          "Old paper folder scans (local OCR, checked by a person before saving)",
          "Offline mode",
        ],
        repo: "https://github.com/Alexander-Tolosa/Gilayon",
      },
      photos: [
        {
          src: "/assets/hackathons/hackiloilo-2026-team.webp",
          alt: "Team KasCoders holding their finalist certificate with organizers at HackIloilo 2026",
          caption: "Team KasCoders with the finalist certificate",
          width: 2048,
          height: 1540,
        },
        {
          src: "/assets/hackathons/gilayon-pitch.webp",
          alt: "The Gilayon pitch deck open on a laptop in the hackathon venue at night",
          caption: "Final pitch deck, 4:58 AM",
          width: 1152,
          height: 2048,
        },
      ],
    },
  ],
};

// Newest certification first. Dates are "Mon YYYY"; ties keep the order written above.
const certTime = (date: string) => {
  const t = Date.parse(`1 ${date}`);
  return Number.isNaN(t) ? 0 : t;
};
content.certifications.sort((a, b) => certTime(b.date) - certTime(a.date));

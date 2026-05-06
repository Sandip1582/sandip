// ====================================
// Portfolio Data Configuration
// ====================================

export const personalInfo = {
  name: "Sandeep Narnaware",
  title: "PHP WordPress Developer",
  email: "sandipnarnaware21@gmail.com",
  phone: "7620863033",
  linkedin: "http://www.linkedin.com/in/sandip-narnaware-b51703171/",
  github: "https://github.com/Sandip1582",
  location: "Nagpur, India",
};

export const heroData = {
  greeting: "Hi, I'm",
  name: "Sandeep Narnaware",
  roles: [
    "PHP WordPress Developer",
    "Frontend Developer",
    "Web Developer",
  ],
  description:
    "I build modern, responsive, scalable, and user-friendly websites using WordPress, PHP, JavaScript, and modern frontend technologies.",
  resumeUrl: "#",
};

export const aboutData = {
  title: "About Me",
  subtitle: "Get to know me",
  description: [
    "I'm a passionate web developer who transitioned from Civil Engineering to the world of development. With a Bachelor of Engineering (Civil Engineering) from BDCOE Sevagram, RTMNU Nagpur, achieving a GPA of 8.37, I discovered my true calling in creating digital experiences.",
    "I focus on building responsive, performance-optimized websites that deliver exceptional user experiences. My journey from engineering to development has given me a unique analytical perspective that I bring to every project.",
  ],
  education: {
    degree: "Bachelor of Engineering (Civil Engineering)",
    institution: "BDCOE Sevagram, RTMNU Nagpur",
    gpa: "8.37",
    duration: "August 2018 – June 2022",
  },
  highlights: [
    "Transitioned from engineering to web development",
    "Focus on responsive & performance-optimized websites",
    "Strong problem-solving background",
    "Continuous learner & tech enthusiast",
  ],
};

export const skillsData = {
  title: "Skills",
  subtitle: "Technologies I work with",
  categories: [
    {
      name: "Languages",
      skills: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "PHP", level: 88 },
        { name: "SQL", level: 80 },
        { name: "MySQL", level: 82 },
      ],
    },
    {
      name: "Tools & Frameworks",
      skills: [
        { name: "WordPress", level: 92 },
        { name: "Elementor", level: 88 },
        { name: "Shopify", level: 75 },
        { name: "Wix", level: 70 },
        { name: "Git", level: 78 },
        { name: "Canva", level: 80 },
      ],
    },
    {
      name: "Soft Skills",
      skills: [
        { name: "Problem Solving", level: 90 },
        { name: "Troubleshooting", level: 88 },
        { name: "Decision Making", level: 85 },
      ],
    },
  ],
};

export const experienceData = {
  title: "Experience",
  subtitle: "My professional journey",
  experiences: [
    {
      company: "Whiz Software's India",
      role: "PHP WordPress Developer",
      location: "Nagpur",
      duration: "Present",
      isCurrent: true,
      responsibilities: [
        "Developed custom WordPress themes from scratch, focusing on responsive design and optimized performance",
        "Built and maintained custom plugins to add new functionality and enhance user experience",
        "WooCommerce integration including payment gateway, inventory management, and custom product displays",
        "WordPress multisite setup and management to support multiple sites with shared themes and plugins",
        "Website maintenance and optimization, including core files, themes, and plugins updates",
        "MySQL database management for data storage, retrieval, and query optimization",
      ],
    },
    {
      company: "AbbyDraw Designs",
      role: "Front-End Development Intern",
      location: "Maharashtra",
      duration: "Feb 2024 – Aug 2024",
      isCurrent: false,
      responsibilities: [
        "Built responsive and interactive UI using HTML, CSS, and JavaScript frameworks",
        "Implemented responsive web design ensuring cross-device compatibility",
        "Created custom WordPress shortcodes for dynamic and customizable content elements",
        "Ensured cross-browser testing across major browsers (Chrome, Firefox, Safari, Edge)",
      ],
    },
  ],
};

export const projectsData = {
  title: "Projects",
  subtitle: "Featured work",
  projects: [
    {
      title: "Rasika Store",
      description:
        "Modern e-commerce website with responsive UI and optimized shopping experience. Features product catalog, cart functionality, and seamless checkout.",
      url: "https://rasikastore.com/",
      techStack: ["WordPress", "WooCommerce", "PHP", "CSS", "JavaScript"],
      image: "/projects/rasika-store.webp",
    },
    {
      title: "Government Dental College Mumbai",
      description:
        "Educational institution website with clean structure and responsive design. Provides comprehensive information about courses, faculty, and admissions.",
      url: "https://gdcmumbai.edu.in/",
      techStack: ["WordPress", "PHP", "HTML", "CSS", "JavaScript"],
      image: "/projects/gdc-mumbai.webp",
    },
    {
      title: "CIIMS Hospital",
      description:
        "Healthcare website focused on accessibility and information management. Features appointment booking, department listings, and doctor profiles.",
      url: "https://ciimsnagpur.com",
      techStack: ["WordPress", "PHP", "MySQL", "CSS", "JavaScript"],
      image: "/projects/ciims-hospital.webp",
    },
  ],
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

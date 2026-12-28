// All public content lives here. Paths beginning with / refer to public/.
export const profile = {
  name: "Swati Shaw",
  role: "Software Engineer",
  specialty: "Backend Developer",
  location: "Kolkata, India",
  email: "swatishaw104@gmail.com",
  availableForWork: true,
  availability: "Open to software engineering roles",
  description:
    "I’m a Computer Science student who enjoys building backend systems, exploring how they scale, and understanding why they fail. I also contribute to Apache Fineract, an open-source banking platform.",
  image: "/images/profile/swati.png",
  resume: "/resume.pdf",
  site: "https://swatishawportfolio.vercel.app",
  contact:
    "Have a role in mind or want to talk about a project? Send me an email.",
};
export const socials = {
  GitHub: "https://github.com/swatishaw1",
  LinkedIn: "https://www.linkedin.com/in/swati-shaw-dev/",
  LeetCode: "https://leetcode.com/u/Swati_shaw/",
};
export const labels = {
  home: "Home",
  experience: "Experience",
  projects: "Projects",
  openSource: "Open Source",
  skills: "Skills",
  education: "Education",
  achievements: "Achievements",
  contact: "Contact",
};
export const experiences = [
  {
    company: "eRevMax",
    role: "Summer Intern",
    date: "May – Jul 2026",
    location: "Kolkata, India",
    product: "RateTiger Hotel Channel Manager",
    details: [
      "Built 20+ REST APIs for hotel management workflows in the Customer Portal prototype.",
      "Protected 10+ endpoints with role-based access and implemented JWT refresh-token rotation.",
      "Separated controllers, business logic and data access so the team could reuse service methods.",
    ],
    technologies: ["Spring Boot", "Spring Security", "MySQL", "OAuth2", "JWT"],
  },
];
// Duplicate an object to add a project. Image, diagram, metrics and links are optional.
export const projects = [
  {
    title: "Layer 7 HTTP Load Balancer",
    featured: true,//To make it like others make this false
    diagram: true,//To make it like others make this false
    description:
      "A Java HTTP proxy that distributes requests across healthy servers using four routing strategies.",
    challenge:
      "Keep requests moving when a backend slows down or stops responding, while limiting queued work.",
    features: [
      "Round robin, weighted round robin, weighted random and least response time routing.",
      "Health checks, timeouts, retries and per-server circuit breakers.",
      "A bounded queue to control overload. Tested with k6 across six EC2 instances.",
    ],
    metrics: ["1,500 req/s peak test rate", "6 EC2 instances"],
    technologies: ["Java 21", "Spring Boot", "AWS EC2", "Docker", "k6"],
    github: "https://github.com/swatishaw1/LoadBalancer",
  },
  {
    title: "Authentication System",
    icon: "lock",
    description:
      "A login service with OAuth2, JWT sessions and one-time passwords.",
    challenge:
      "Keep sessions usable while limiting the lifetime of each refresh token.",
    features: [
      "Rotate refresh tokens when sessions renew.",
      "Support OTP-based password creation.",
    ],
    technologies: ["Java", "Spring Security", "MySQL", "React"],
    github: "https://github.com/swatishaw1/Auth_System",
  },
  {
    title: "DropBG",
    icon: "image",
    description:
      "A background remover with a before-and-after preview and per-user credits.",
    challenge: "Track image processing credits for each authenticated user.",
    features: [
      "Sync Clerk user events with MySQL.",
      "Request background removal through ClipDrop and download the result.",
    ],
    technologies: ["React", "Spring Boot", "Clerk", "MySQL"],
    github: "https://github.com/swatishaw1/DropBG",
    liveDemo:
      "https://drive.google.com/file/d/1TjgrmTm39unoY1HEZNavkuby_8SF83n-/view",
  },
  {
    title: "Email Writer AI",
    icon: "mail",
    description:
      "A Chrome extension that drafts and rewrites emails in a chosen tone.",
    features: [
      "Use message context and tone to guide drafts.",
      "Send requests to Gemini through a Spring Boot API.",
    ],
    technologies: ["JavaScript", "React", "Gemini API", "Spring Boot"],
    github: "https://github.com/swatishaw1/Email-Writer-Ai",
    liveDemo:
      "https://drive.google.com/file/d/1e7uYdv4-5jmPrHoYp9bQpgvI_E6vgtyv/view",
  },
];
// Status is a snapshot. Update it here when a pull request changes.
export const openSource = [
  {
    name: "Apache Fineract",
    repo: "apache/fineract",
    username: "swatishaw1",
  },
];
export const skills = {
  Languages: ["Java", "JavaScript", "SQL", "C(Basic)"],
  Backend: [
    "Spring Boot",
    "Spring Security",
    "JPA",
    "Hibernate",
    "REST APIs",
    "OAuth2",
    "JWT",
  ],
  Frontend: [
    "React",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
  ],
  Databases: ["MySQL", "PostgreSQL"],
  "Cloud & DevOps": ["AWS EC2", "Docker", "GitHub Actions", "Linux", "Vercel"],
  "Testing & Tools": [
    "JUnit",
    "Mockito",
    "k6",
    "Postman",
    "Git",
    "IntelliJ IDEA",
  ],
};
export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "Institute of Engineering & Management, Kolkata",
    date: "2023 – 2027",
    grade: "8.72 CGPA",
  },
  {
    degree: "Higher Secondary · WBCHSE",
    school: "Bidhannagar Government High School, Kolkata",
    date: "2022 – 2023",
    grade: "79.8%",
  },
  {
    degree: "Secondary · WBBSE",
    school: "Lake Town Govt. Sponsored Girls High School, Kolkata",
    date: "2020 – 2021",
    grade: "84.85%",
  },
];
export const achievements = [
  {
    title: "500+ DSA problems solved",
    issuer: "LeetCode",
    url: socials.LeetCode,
  },
];
export const certifications = [
  { title: "Programming in Java", 
    issuer: "NPTEL · IIT Kharagpur",
    url: "https://drive.google.com/file/d/1_ER1sEty4BSOnLd_4K43vJLSZxnQvVC8/view"
  },
  {
    title: "Computer Networks and Internet Protocol",
    issuer: "NPTEL · IIT Kharagpur",
    url: "https://drive.google.com/file/d/1AajHTuUP_0W6jRyoeGhOkrXO5T_HCF53/view"
  },
  { title: "Real Venture Certified", 
    issuer: "Wadhwani Foundation", 
    url: "https://drive.google.com/file/d/1U4UCrmvGgLiAmGRlAvlYjPkqrRBjL-IE/view" 
  },
];

// All About-page content lives here. Edit text here, not in the components.

export const intro = {
  name: "Makchanlimeng",
  nickname: "Limeng",
  paragraphs: [
    "I'm a Management Information Systems student at SETEC Institute, from Kampong Chhnang province.",
    "I got into technology because I was curious how websites and applications work behind the scenes. Once I started programming, I found I enjoy building things, solving problems, and turning ideas into real applications.",
    "I'm curious and self-motivated. On a project I like to try different solutions, pay attention to details, and keep improving my work.",
  ],
  roles: ["Web Developer", "Flutter Android Developer"],
  facts: [
    { label: "From", value: "Kampong Chhnang, Cambodia" },
    { label: "Studying", value: "MIS at SETEC Institute" },
    { label: "Focus", value: "Web and Flutter development" },
  ],
  interests: ["Music", "Games", "Photography", "Design", "Traveling"],
};

export const education = [
  {
    school: "Borey Vichea School",
    degree: "High School (BacII)",
    period: "2023",
    courses: [],
  },
  {
    school: "SETEC Institute",
    degree: "Management Information Systems (MIS)",
    period: "Jan 2024 – Expected graduation 2027",
    courses: [
      "Programming",
      "Database Management",
      "Web Development",
      "Systems Analysis and Design",
      "Mobile Application Development",
    ],
  },
];

export const experience = [
  {
    role: "Assistant Inventory",
    company: "Domrey Mother & Child Clinic",
    period: "Dec 2025 – Present",
    duties: [
      "Organize medical supplies on shelves and monitor stock so there is enough for monthly use.",
      "Receive incoming medical and general supplies, and issue them to the PH, OPD, and IPD departments.",
      "Enter supplier invoices into the inventory system and prepare purchase orders.",
      "Manage housekeeping inventory and stock availability.",
      "Set up printers, connect them to computers, and fix network and IP address errors.",
    ],
    skills: [
      "Inventory and stock management",
      "Purchase orders and invoices",
      "Basic IT support",
      "Printer and network troubleshooting",
      "Cross-department communication",
    ],
  },
];

export const projects = [
  {
    name: "E-Commerce Mobile App",
    description:
      "A Flutter mobile app with a Java Spring Boot backend, built for a university assignment. It was a team project, and I built all of it myself.",
    tech: ["Flutter", "Java", "Spring Boot"],
    repo: "https://github.com/Meng-18/e-commerce-mobile-app",
  },
];

// learning: true shows a small "learning" tag next to the skill
export const skillGroups = [
  {
    title: "Web",
    items: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React.js", learning: true },
      { name: "Next.js", learning: true },
    ],
  },
  {
    title: "Mobile",
    items: [{ name: "Dart" }, { name: "Flutter", learning: true }],
  },
  {
    title: "Backend",
    items: [
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Laravel", learning: true },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Oracle" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Swagger UI" },
      { name: "Postman (basic)" },
    ],
  },
];

export const languages = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Intermediate" },
];

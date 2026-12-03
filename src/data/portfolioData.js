/**
 * Verified portfolio data for Abhijit Kumar Singh.
 */

export const personalInfo = {
  name: "Abhijit Kumar Singh",
  role: "Software Developer",
  headline: "Full-Stack Developer · CSE Student",
  intro:
    "Building practical, maintainable software systems while strengthening my Computer Science fundamentals.",
  location: "Motihari, Bihar, India",
  college: "Greater Noida Institute of Technology (GNIOT)",
  degree: "B.Tech in Computer Science & Engineering",
  expectedGraduation: "2029",
  careerGoal: "Software Engineer at a top product-based company.",
  availability: "Open to Software Engineering Internships",
  preferredLocations: "Noida, Greater Noida & Delhi NCR",
  profileImage: "/images/profile.jpg",
  email: "abhijitkumarsingh74@gmail.com",
  github: "https://github.com/abhijitkumarsingh-tech",
  linkedin: "https://linkedin.com/in/abhijit-kumar-singh-551196369/",
  // Set to "/resume.pdf" once a finalized resume PDF is placed in public/
  resumeUrl: null,
};

export const aboutContent = {
  statement:
    "I am a Computer Science and Engineering student focused on full-stack development and understanding how reliable software systems work under the hood.",
  detail:
    "Across personal builds with React, Node.js, Express, MongoDB, Python, Flask, and MySQL, I focus on clean architecture, role-based workflows, and structured problem solving—while sharpening Data Structures and Algorithms every day.",
  highlights: [
    { label: "Current Study", value: "B.Tech CSE at GNIOT · Expected 2029" },
    { label: "Core Stack", value: "React, Node.js, Express, MongoDB, Python, Flask, MySQL" },
    { label: "Current Focus", value: "DSA, Problem Solving & Production-Oriented Projects" },
    { label: "Target", value: "Software Engineer at a top product-based company" },
  ],
};

export const projects = [
  {
    id: "staffsync-hrms",
    index: "01",
    title: "StaffSync HRMS",
    type: "Full-Stack MERN Application",
    status: "Live",
    isLive: true,
    description:
      "A centralized Human Resource Management System engineered to handle employee records, attendance tracking, leave approvals, and organizational workflows with strict role-based access.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    highlights: [
      {
        title: "Role-Based Access Control",
        detail: "Dedicated HR Admin, Manager, and Employee login portals with scoped permissions.",
      },
      {
        title: "Employee & Profile Directory",
        detail: "Centralized employee management, profile updates, and organizational statistics dashboard.",
      },
      {
        title: "Attendance & Leave Engine",
        detail: "Daily attendance tracking, leave applications, manager approvals, and leave balance tracking.",
      },
      {
        title: "Team Operations",
        detail: "Built-in organizational announcements and training program management.",
      },
    ],
    liveUrl: "https://staff-sync-hrms-delta.vercel.app",
    githubUrl: "https://github.com/abhijitkumarsingh-tech/StaffSync-HRMS",
    // Replace with "/images/projects/staffsync-hrms.webp" when real screenshot is ready
    screenshotSrc: null,
  },
  {
    id: "smart-complaint-system",
    index: "02",
    title: "Smart Complaint Management System",
    type: "Full-Stack Web Application",
    status: "Completed · Local",
    isLive: false,
    description:
      "A structured grievance redressal web platform enabling citizens to file categorized complaints and monitor resolution progress, paired with an administrative control dashboard.",
    technologies: ["Python", "Flask", "HTML", "CSS", "Tailwind CSS", "MySQL"],
    highlights: [
      {
        title: "Dual Auth Workflows",
        detail: "Separate user registration/login and privileged administrator dashboard access.",
      },
      {
        title: "Categorized Intake",
        detail: "Supports Water, Electricity, Road, Garbage, and general complaint routing.",
      },
      {
        title: "Admin Resolution Pipeline",
        detail: "Admins inspect all incoming complaints and update real-time status progression.",
      },
      {
        title: "History & MySQL Persistence",
        detail: "Users track live complaint status and complete submission history backed by MySQL.",
      },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/abhijitkumarsingh-tech/complaint-system",
    // Replace with "/images/projects/complaint-system.webp" when real screenshot is ready
    screenshotSrc: null,
  },
];

export const skillGroups = [
  {
    tier: "Strong",
    index: "01",
    caption: "Foundational tools and languages used regularly across projects and coursework.",
    items: [
      { name: "C", domain: "Language" },
      { name: "Python", domain: "Language" },
      { name: "HTML", domain: "Frontend" },
      { name: "CSS", domain: "Frontend" },
      { name: "MySQL", domain: "Database" },
      { name: "Git & GitHub", domain: "Version Control" },
    ],
  },
  {
    tier: "Intermediate",
    index: "02",
    caption: "Applied directly in full-stack applications and client-server workflows.",
    items: [
      { name: "C++", domain: "Language" },
      { name: "JavaScript", domain: "Frontend" },
      { name: "React.js", domain: "Frontend" },
      { name: "Node.js", domain: "Backend" },
      { name: "MongoDB", domain: "Database" },
      { name: "Flask", domain: "Backend" },
    ],
  },
  {
    tier: "Currently Learning",
    index: "03",
    caption: "Actively building fluency through backend architecture and algorithmic practice.",
    items: [
      { name: "Java", domain: "Language" },
      { name: "Express.js", domain: "Backend" },
      { name: "Data Structures & Algorithms", domain: "CS Core" },
    ],
  },
];

export const educationList = [
  {
    id: "btech-gniot",
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Greater Noida Institute of Technology (GNIOT)",
    period: "Expected 2029",
    badge: "Pursuing",
    current: true,
    details: [],
  },
  {
    id: "diploma-gpwc",
    degree: "Diploma — Computer Science & Engineering",
    institution: "Government Polytechnic West Champaran (GPWC)",
    period: "2023–2026",
    badge: "First Class",
    current: false,
    details: ["Board: SBTE Bihar", "CGPA: 7.84"],
  },
  {
    id: "class10-bseb",
    degree: "Class 10 — Secondary Examination",
    institution: "Bihar School Examination Board (BSEB)",
    period: "Completed",
    badge: "76.4%",
    current: false,
    details: ["Board: BSEB", "Percentage: 76.4%"],
  },
];

export const codingProfiles = [
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "u/8v2qt4KzTn",
    url: "https://leetcode.com/u/8v2qt4KzTn/",
    focus: "Algorithmic problem solving & DSA patterns",
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    handle: "@abhijitkumarsin3",
    url: "https://www.hackerrank.com/profile/abhijitkumarsin3",
    focus: "Core language & programming practice",
  },
  {
    id: "geeksforgeeks",
    name: "GeeksforGeeks",
    handle: "abhijitkumyp97",
    url: "https://www.geeksforgeeks.org/profile/abhijitkumyp97?tab=overview",
    focus: "Data structures & computer science topics",
  },
];

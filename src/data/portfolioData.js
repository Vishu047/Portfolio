export const personalInfo = {
  name: "Vishu Kumar Singh",
  displayName: "Vishu",
  title: "Web Developer & Java Enthusiast",
  subtitle: "Building efficient and innovative software solutions",
  email: "vishu9e@gmail.com",
  phone: "+91 8077291011",
  linkedin: "https://www.linkedin.com/in/vishu-kumar-singh-ba4918289/",
  github: "https://github.com/Vishu047",
  university: "VIT Bhopal",
  degree: "B.Tech in Computer Science",
  graduationYear: "2027",
  bio: `I'm Vishu, a dedicated B.Tech student at VIT Bhopal, on track to graduate in 2027. Having established a strong foundation in front-end development, I am now expanding my skills into back-end technologies. My proficiency in Java is a key strength, which I actively use to master complex Data Structures and Algorithms. I am passionate about building efficient and innovative software solutions and eager to apply my knowledge to new challenges.`,
};

export const skills = [
  { name: "Java", category: "Languages", level: 90, icon: "☕" },
  { name: "JavaScript", category: "Languages", level: 80, icon: "⚡" },
  { name: "HTML5", category: "Frontend", level: 95, icon: "🌐" },
  { name: "CSS3", category: "Frontend", level: 90, icon: "🎨" },
  { name: "React.js", category: "Frontend", level: 75, icon: "⚛️" },
  { name: "Node.js", category: "Backend", level: 70, icon: "🟢" },
  { name: "SQL", category: "Database", level: 75, icon: "🗄️" },
  { name: "Data Structures", category: "Core CS", level: 85, icon: "🏗️" },
  { name: "Algorithms", category: "Core CS", level: 85, icon: "🧠" },
  { name: "Git & GitHub", category: "Tools", level: 80, icon: "🔧" },
  { name: "Front-End Dev", category: "Development", level: 90, icon: "💻" },
  { name: "Back-End Dev", category: "Development", level: 65, icon: "🖥️" },
];

export const projects = [
  {
    id: 1,
    title: "Interactive Periodic Table",
    description:
      "A fully interactive, web-based periodic table of elements built using modern HTML, CSS, and JavaScript. The table is dynamically generated from a data set, correctly placing each color-coded element based on its chemical category, group, and period.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://github.com/Vishu047/Interactive-Periodic-Table.git",
    featured: true,
    gradient: "linear-gradient(135deg, #6C63FF, #3B82F6)",
  },
  {
    id: 2,
    title: "Cloud-Based IDE",
    description:
      "A full-stack cloud-based IDE with real-time code editing, execution sandbox, authentication, and project management. Built with React, Node.js, and Firebase.",
    tech: ["React.js", "Node.js", "Firebase", "Monaco Editor"],
    link: "https://github.com/Vishu047",
    featured: true,
    gradient: "linear-gradient(135deg, #F59E0B, #EF4444)",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A modern, multi-page portfolio website built with React.js featuring dark theme, glassmorphism, smooth animations, and responsive design.",
    tech: ["React.js", "Framer Motion", "CSS3"],
    link: "https://github.com/Vishu047",
    featured: false,
    gradient: "linear-gradient(135deg, #10B981, #06B6D4)",
  },
];

export const experiences = [
  {
    id: 1,
    title: "FOSS Hack 2025 Participant",
    organization: "FOSS United",
    date: "February 2025",
    description:
      "Participated in FOSS Hack 2025, a 48-hour hybrid hackathon celebrating the 5th anniversary of FOSS United. Collaborated with peers to build open-source software solutions.",
    link: "https://fossunited.org/fosshack/2025",
    type: "hackathon",
    image: "/foss.png",
  },
  {
    id: 2,
    title: "B.Tech Computer Science",
    organization: "VIT Bhopal University",
    date: "2023 — 2027",
    description:
      "Pursuing Bachelor of Technology in Computer Science Engineering. Building strong foundations in programming, algorithms, data structures, and web development.",
    type: "education",
  },
  {
    id: 3,
    title: "12th Grade (Higher Secondary)",
    organization: "DAV Centenary Public School, Haridwar",
    date: "2023",
    description:
      "Completed higher secondary education with a strong focus on science and foundational academics.",
    type: "education",
  },
];

export const stats = [
  { label: "Projects Built", value: 3, suffix: "+" },
  { label: "Technologies", value: 10, suffix: "+" },
  { label: "Hackathons", value: 1, suffix: "" },
  { label: "Year of Graduation", value: 2027, suffix: "" },
];

export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/profile", label: "Profile" },
  { path: "/projects", label: "Projects" },
  { path: "/experience", label: "Experience" },
];

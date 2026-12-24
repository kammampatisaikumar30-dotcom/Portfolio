export const SKILLS = [
  ["React", "react"],
  ["JavaScript", "javascript"],
  ["HTML5", "html5"],
  ["CSS3", "css3"],
  ["MySQL", "mysql"],
  ["MongoDB", "mongodb"],
  ["Git", "git"],
  ["Python", "python"],
  ["Java", "java"],
  ["WebSocket", "/logos/websocket.svg"],
  ["Node.js", "nodejs"],
  ["Spring Boot", "/logos/spring-boot.svg"],
  ["NLP", "/logos/nlp.svg"],
  ["Flask", "/logos/flask.svg"],
  ["JDBC", "/logos/jdbc.svg"],
].map(([name, icon]) => ({
  name,
  logo: icon.startsWith("/") ? icon : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}/${icon}-original.svg`,
}));

export const ROWS = [
  [
    { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Web Design"] },
    { title: "Backend", items: ["Node.js", "Java", "Python", "WebSocket", "JDBC"] },
    { title: "Frameworks & Libraries", items: ["Spring Boot", "Flask", "React Router", "Framer Motion"] },
  ],
  [
    { title: "Development Tools", items: ["Git", "GitHub", "VS Code", "Vite", "npm"] },
    { title: "Databases", items: ["SQL", "MySQL", "MongoDB", "Relational Databases", "Document Databases"] },
    { title: "Programming Languages", items: ["Java", "Python", "JavaScript"] },
  ],
];

export const resumeSkills = [...new Set([
  ...ROWS.flat().flatMap(group => group.items),
  ...SKILLS.map(skill => skill.name),
])];

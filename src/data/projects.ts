export const projects = [
  {
    title: "Paycheck Calculator",
    type: "Personal Finance Tool",
    description:
      "A paycheck calculator for tipped restaurant workers. It lets you track multiple jobs, each with its own hourly rate, tipout %, tax rate, and overtime rule (weekly or daily), and shows your real take-home pay as you type.",
    stack: ["JavaScript", "HTML", "CSS"],
    image: "/paycheckImg.png",
    alt: "Numbers",
    github: "https://github.com/cleamorales/payroll-calculator",
  },
  {
    title: "Study Behavior Tracker",
    type: "Productivity tool",
    description:
      "A personal productivity tool that allows users to log daily study hours, sleep, workouts, focus, and mood. It organizes data over time, tracks progress, highlights trends, and helps users identify patterns in their habits to improve productivity and wellness.",
    stack: ["React", "Node.js", "MySQL", "Express"],
    image: "/studytrackerImg.png",
    alt: "studying",
    github: "https://github.com/cleamorales/study-tracker",
  },
];

export type Project = (typeof projects)[number];
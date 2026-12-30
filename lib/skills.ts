/**
 * skills.ts
 * ---------
 * Skills data grouped by category, extracted from the resume.
 * Import this in the Skills component — never hardcode skill lists
 * inside components.
 */

/** Shape of a skill category */
export interface SkillCategory {
  category: string;
  skills: string[];
}

/** All skill categories — matches the resume grouping */
export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["C", "C++", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Distributed Systems",
    ],
  },
  {
    category: "Databases & Web",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "FastAPI",
      "Node.js",
      "Express.js",
      "React.js",
      "REST APIs",
      "WebSocket",
    ],
  },
  {
    category: "AI & GenAI",
    skills: [
      "Azure OpenAI",
      "Gemini API",
      "Hugging Face Transformers",
      "pgvector",
      "Prompt Engineering",
    ],
  },
  {
    category: "Tools",
    skills: ["Docker", "Linux", "Azure", "Git", "Postman", "Hadoop (MapReduce)"],
  },
];

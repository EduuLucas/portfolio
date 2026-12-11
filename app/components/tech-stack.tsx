"use client"

import { useLanguage } from "@/lib/i18n"

const technologies = [
  {
    category: "Frontend & Mobile",
    skills: ["React", "React Native", "TypeScript", "JavaScript", "Next.js", "Vue.js", "Tailwind CSS", "React Query", "Redux", "Zustand", "Expo"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "Python", "Prisma", "Kafka", "WebSockets", "PostgreSQL", "MongoDB", "Redis", "Firebase"],
  },
  {
    category: "DevOps",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Nginx", "New Relic", "Datadog", "Prometheus", "Grafana"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "GitLab", "Jest", "Jira", "Trello"],
  },
]

export default function TechStack() {
  const { t } = useLanguage()

  return (
    <dl className="max-w-3xl divide-y border-y">
      {technologies.map((tech) => (
        <div key={tech.category} className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="font-mono text-xs leading-6 text-subtle">{tech.category === "Tools" ? t.tools : tech.category}</dt>
          <dd className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-6">
            {tech.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

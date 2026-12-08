"use client"

import { Card } from "@/components/ui/card"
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
    <div className="grid gap-6 md:grid-cols-2">
      {technologies.map((tech) => (
        <Card key={tech.category} className="p-6">
          <h3 className="text-lg font-semibold mb-4">{tech.category === "Tools" ? t.tools : tech.category}</h3>
          <div className="flex flex-wrap gap-2">
            {tech.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}


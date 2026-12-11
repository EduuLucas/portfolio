"use client"

import { useLanguage } from "@/lib/i18n"
import { experiences } from "@/lib/resume"
import { cn } from "@/lib/utils"

export default function Experience() {
  const { language } = useLanguage()

  return (
    <ol className="max-w-3xl border-l">
      {experiences.map((job, index) => (
        <li key={`${job.company}-${job.period.en}`} className="relative pb-12 pl-8 last:pb-0">
          <span
            className={cn(
              "absolute -left-1 top-1.5 h-2 w-2 rounded-full",
              index === 0 ? "bg-brand" : "bg-border ring-1 ring-subtle/40",
            )}
          />
          <p className="font-mono text-xs leading-5 text-subtle">{job.period[language]}</p>
          <h3 className="mt-1 text-lg font-medium">
            {job.role[language]} <span className="text-subtle">·</span> {job.company}
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
            {job.highlights.map((item) => (
              <li key={item.en}>{item[language]}</li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-subtle">
            {job.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </p>
        </li>
      ))}
    </ol>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n"
import { experiences } from "@/lib/resume"

export default function Experience() {
  const { language } = useLanguage()

  return (
    <ol className="mx-auto max-w-3xl space-y-6">
      {experiences.map((job) => (
        <li key={`${job.company}-${job.period.en}`}>
          <Card className="p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">
                {job.role[language]} · {job.company}
              </h3>
              <p className="shrink-0 text-sm text-muted-foreground">{job.period[language]}</p>
            </div>
            <ul className="my-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {job.highlights.map((item) => (
                <li key={item.en}>{item[language]}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        </li>
      ))}
    </ol>
  )
}

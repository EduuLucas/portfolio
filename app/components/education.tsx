"use client"

import { useLanguage } from "@/lib/i18n"
import { education, languages } from "@/lib/resume"

export default function Education() {
  const { language, t } = useLanguage()

  return (
    <dl className="max-w-3xl divide-y border-y">
      {education.map((item) => (
        <div key={item.school} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="font-mono text-xs leading-6 text-subtle">{item.period[language]}</dt>
          <dd>
            <p className="font-medium">{item.school}</p>
            <p className="text-sm text-muted-foreground">{item.course[language]}</p>
          </dd>
        </div>
      ))}
      <div className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
        <dt className="font-mono text-xs leading-6 text-subtle">{t.spokenLanguages}</dt>
        <dd className="text-sm text-muted-foreground">{languages.map((item) => item[language]).join(" · ")}</dd>
      </div>
    </dl>
  )
}

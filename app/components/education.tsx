"use client"

import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n"
import { education, languages } from "@/lib/resume"

export default function Education() {
  const { language, t } = useLanguage()

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {education.map((item) => (
        <Card key={item.school} className="p-6">
          <h3 className="text-lg font-semibold">{item.school}</h3>
          <p className="text-sm text-muted-foreground">{item.course[language]}</p>
          <p className="text-sm text-muted-foreground">{item.period[language]}</p>
        </Card>
      ))}
      <Card className="p-6">
        <h3 className="text-lg font-semibold">{t.spokenLanguages}</h3>
        <p className="text-sm text-muted-foreground">{languages.map((item) => item[language]).join(" · ")}</p>
      </Card>
    </div>
  )
}

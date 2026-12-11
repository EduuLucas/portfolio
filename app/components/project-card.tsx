"use client"

import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  link?: string
  tags: string[]
  featured?: boolean
}

export default function ProjectCard({ title, description, image, link, tags, featured }: ProjectCardProps) {
  const { t } = useLanguage()
  const host = link ? new URL(link).host : null

  return (
    <Card className={cn("flex flex-col gap-6 p-2", featured && "md:col-span-2 lg:flex-row lg:items-center lg:gap-10")}>
      <div className={cn("overflow-hidden rounded-lg border bg-muted", featured && "lg:w-[60%] lg:shrink-0")}>
        {host && <p className="border-b px-3 py-2 font-mono text-xs leading-4 text-subtle">{host}</p>}
        <div className="relative aspect-video">
          <Image src={image} alt={title} fill className="object-cover object-top" />
        </div>
      </div>
      <div className={cn("flex flex-1 flex-col gap-4 px-4 pb-4", featured && "lg:py-4 lg:pl-0 lg:pr-6")}>
        <div className="space-y-2">
          <h3 className={cn("font-medium tracking-tight", featured ? "text-2xl" : "text-xl")}>{title}</h3>
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-subtle">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </p>
        {link ? (
          <Link
            href={link}
            target="_blank"
            className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-foreground"
          >
            {t.visit}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        ) : (
          <span className="mt-auto text-sm text-subtle">{t.inProgress}</span>
        )}
      </div>
    </Card>
  )
}

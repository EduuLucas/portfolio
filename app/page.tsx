"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n"
import { experiences } from "@/lib/resume"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import Link from "next/link"
import type React from "react"
import ContactForm from "./components/contact-form"
import Education from "./components/education"
import Experience from "./components/experience"
import ProjectCard from "./components/project-card"
import TechStack from "./components/tech-stack"

function Section({
  id,
  title,
  wide = false,
  children,
}: {
  id?: string
  title: string
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className="border-t py-16 md:py-24">
      <div className={wide ? "space-y-12" : "grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12"}>
        <h2 className="text-2xl font-medium tracking-tight md:text-3xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

const socials = [
  { label: "GitHub", handle: "EduuLucas", href: "https://github.com/EduuLucas", Icon: Github },
  { label: "LinkedIn", handle: "elucascrispim", href: "https://linkedin.com/in/elucascrispim", Icon: Linkedin },
  { label: "Twitter", handle: "HeyDudxs", href: "https://twitter.com/HeyDudxs", Icon: Twitter },
  { label: "Email", handle: "elucas.crispim@gmail.com", href: "mailto:elucas.crispim@gmail.com", Icon: Mail },
]

const navLink = "text-muted-foreground transition-colors hover:text-foreground"

export default function Page() {
  const { language, t, toggleLanguage } = useLanguage()
  const current = experiences[0]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-8 px-6">
          <Link href="/" className="font-medium tracking-tight">
            Dudxs.dev
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link href="#about" className={navLink}>
              {t.about}
            </Link>
            <Link href="#experience" className={navLink}>
              {t.experience}
            </Link>
            <Link href="#projects" className={navLink}>
              {t.projects}
            </Link>
            <Link href="#education" className={navLink}>
              {t.education}
            </Link>
            <Link href="#contact" className={navLink}>
              {t.contact}
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="font-mono text-xs text-muted-foreground"
              onClick={toggleLanguage}
              aria-label={t.switchLanguage}
            >
              {language === "pt" ? "EN" : "PT"}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={language === "pt" ? "/EDUARDO_LUCAS_CURRICULO.pdf" : "/EDUARDO_LUCAS_RESUME.pdf"} download>
                {t.resume}
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section id="about" className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:py-32">
          <div className="enter space-y-6" style={{ "--i": 0 } as React.CSSProperties}>
            <div className="space-y-3">
              <p className="text-lg font-medium text-brand">{t.headline}</p>
              <h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">
                Eduardo Lucas Crispim
              </h1>
            </div>
            <div className="max-w-xl space-y-4">
              <p className="text-lg leading-7 text-muted-foreground">{t.intro}</p>
              <p className="leading-6 text-subtle">{t.introMore}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button size="lg" asChild>
                <Link href="#contact">{t.contactTitle}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#projects">{t.projects}</Link>
              </Button>
            </div>
          </div>

          <dl
            className="enter divide-y rounded-xl border bg-card text-sm"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <div className="grid grid-cols-[7rem_1fr] gap-4 p-5">
              <dt className="font-mono text-xs leading-5 text-subtle">{t.locationLabel}</dt>
              <dd>{t.location}</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 p-5">
              <dt className="font-mono text-xs leading-5 text-subtle">{t.currentLabel}</dt>
              <dd>
                {current.role[language]}
                <span className="block text-muted-foreground">
                  {current.company} <span className="font-mono text-xs text-subtle">{current.period[language]}</span>
                </span>
              </dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 p-5">
              <dt className="font-mono text-xs leading-5 text-subtle">{t.mainStackLabel}</dt>
              <dd className="font-mono text-[13px] leading-5 text-muted-foreground">
                React, React Native, Node.js, TypeScript
              </dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 p-5">
              <dt className="font-mono text-xs leading-5 text-subtle">{t.linksLabel}</dt>
              <dd>
                <ul className="space-y-2">
                  {socials.map(({ label, handle, href, Icon }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        className="group flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                        <span className="sr-only">{label}</span>
                        <span className="truncate">{handle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        <Section id="experience" title={t.experience}>
          <Experience />
        </Section>

        <Section id="projects" title={t.projects} wide>
          <div className="grid gap-6 md:grid-cols-2">
            <ProjectCard
              featured
              title="Financialize"
              image="/projects/financialize.png"
              description={t.financializeDescription}
              link="https://financialize.dudxs.dev"
              tags={["SvelteKit", "Fastify", "SQLite", "Docker"]}
            />
            <ProjectCard
              title={t.energyTitle}
              image="/projects/energia.png"
              description={t.energyDescription}
              link="https://energy.dudxs.dev"
              tags={["Python", "Tuya", "Docker"]}
            />
            <ProjectCard
              title="clone-tabnews"
              image="/projects/clone-tabnews.png"
              description={t.tabnewsDescription}
              tags={["Next.js", "React"]}
            />
          </div>
        </Section>

        <Section title={t.stack}>
          <TechStack />
        </Section>

        <Section id="education" title={t.education}>
          <Education />
        </Section>

        <Section id="contact" title={t.contactTitle}>
          <div className="max-w-xl">
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <p className="font-mono text-xs text-subtle">© 2026 Dudxs.dev. {t.rights}</p>
        </div>
      </footer>
    </div>
  )
}

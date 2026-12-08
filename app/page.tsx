"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import Link from "next/link"
import ContactForm from "./components/contact-form"
import Education from "./components/education"
import Experience from "./components/experience"
import ProjectCard from "./components/project-card"
import TechStack from "./components/tech-stack"

export default function Page() {
  const { language, t, toggleLanguage } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex px-8 h-14 items-center">
          <div className="mr-4 hidden md:flex">
            <Link className="mr-6 flex items-center space-x-2" href="/">
              <span className="hidden font-bold sm:inline-block">Dudxs.dev</span>
            </Link>
            <nav className="flex items-center space-x-6 text-sm font-medium">
              <Link href="#about" className="transition-colors hover:text-foreground/80">
                {t.about}
              </Link>
              <Link href="#experience" className="transition-colors hover:text-foreground/80">
                {t.experience}
              </Link>
              <Link href="#projects" className="transition-colors hover:text-foreground/80">
                {t.projects}
              </Link>
              <Link href="#education" className="transition-colors hover:text-foreground/80">
                {t.education}
              </Link>
              <Link href="#contact" className="transition-colors hover:text-foreground/80">
                {t.contact}
              </Link>
            </nav>
          </div>
          <Button
            variant="ghost"
            className="ml-auto mr-2"
            onClick={toggleLanguage}
            aria-label={t.switchLanguage}
          >
            {language === "pt" ? "EN" : "PT"}
          </Button>
          <Button variant="outline" asChild>
            <a href={language === "pt" ? "/EDUARDO_LUCAS_CURRICULO.pdf" : "/EDUARDO_LUCAS_RESUME.pdf"} download>
              {t.resume}
            </a>
          </Button>
        </div>
      </header>

      <main className="px-4 md:px-6">
        <section id="about" className="py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Eduardo Lucas Crispim
                </h1>
                <p className="text-xl font-medium md:text-2xl">{t.headline}</p>
                <p className="text-sm text-muted-foreground">{t.location}</p>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  {t.intro}
                </p>
                <p className="mx-auto max-w-[700px] text-gray-500 dark:text-gray-400">{t.introMore}</p>
              </div>
              <div className="space-x-4">
                <Link href="https://github.com/EduuLucas" target="_blank">
                  <Button variant="outline" size="icon">
                    <Github className="h-4 w-4" />
                    <span className="sr-only">GitHub</span>
                  </Button>
                </Link>
                <Link href="https://linkedin.com/in/elucascrispim" target="_blank">
                  <Button variant="outline" size="icon">
                    <Linkedin className="h-4 w-4" />
                    <span className="sr-only">LinkedIn</span>
                  </Button>
                </Link>
                <Link href="https://twitter.com/HeyDudxs" target="_blank">
                  <Button variant="outline" size="icon">
                    <Twitter className="h-4 w-4" />
                    <span className="sr-only">Twitter</span>
                  </Button>
                </Link>
                <Link href="mailto:elucas.crispim@gmail.com">
                  <Button variant="outline" size="icon">
                    <Mail className="h-4 w-4" />
                    <span className="sr-only">Email</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">{t.experience}</h2>
            <Experience />
          </div>
        </section>

        <section id="projects" className="py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">{t.projects}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ProjectCard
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
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">
              Tech Stack
            </h2>
            <TechStack />
          </div>
        </section>

        <section id="education" className="py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">{t.education}</h2>
            <Education />
          </div>
        </section>

        <section id="contact" className="py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">
                {t.contactTitle}
              </h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6">
          <p className="text-xs text-gray-500 dark:text-gray-400">© 2026 Dudxs.dev. {t.rights}</p>
        </div>
      </footer>
    </div>
  )
}


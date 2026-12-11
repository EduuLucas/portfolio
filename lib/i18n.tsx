"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

const pt = {
  about: "Sobre",
  projects: "Projetos",
  contact: "Contato",
  resume: "Currículo",
  headline: "Engenheiro de Software",
  intro: "Desenvolvedor Full-Stack com 8 anos de experiência, especializado em React, React Native, Node.js e TypeScript, com foco em aplicações escaláveis e de alta performance.",
  introMore: "Já atuei no desenvolvimento e na arquitetura de soluções complexas, liderei tecnicamente projetos de alta demanda e participei da publicação de aplicativos nas principais lojas.",
  location: "Cajazeiras, PB, Brasil",
  locationLabel: "Local",
  currentLabel: "Atualmente",
  mainStackLabel: "Stack principal",
  linksLabel: "Links",
  stack: "Tecnologias",
  experience: "Experiência",
  education: "Formação",
  spokenLanguages: "Idiomas",
  contactTitle: "Entre em contato",
  name: "Nome",
  email: "Email",
  message: "Mensagem",
  send: "Enviar",
  sending: "Enviando",
  success: "Mensagem enviada, obrigado pelo contato",
  error: "Não foi possível enviar, tente novamente",
  rights: "Todos os direitos reservados.",
  tools: "Ferramentas",
  visit: "Acessar o site",
  inProgress: "Em desenvolvimento",
  switchLanguage: "Switch to English",
  financializeDescription:
    "Controle financeiro mensal com contas por usuário, faturas, receitas, categorias de gasto e gráficos de análise.",
  energyTitle: "Consumo de energia",
  energyDescription:
    "Dashboard do consumo de tomadas inteligentes Tuya, com ranking, projeção de custo e gráficos por hora e por dia.",
  tabnewsDescription: "Implementação do TabNews, feita como projeto de estudo no curso.dev.",
}

const en: typeof pt = {
  about: "About",
  projects: "Projects",
  contact: "Contact",
  resume: "Resume",
  headline: "Software Engineer",
  intro: "Full-Stack Developer with 8 years of experience, specialized in React, React Native, Node.js and TypeScript, focused on scalable, high-performance applications.",
  introMore: "I have developed and architected complex solutions, technically led high-demand projects and helped publish apps on the major app stores.",
  location: "Cajazeiras, PB, Brazil",
  locationLabel: "Location",
  currentLabel: "Currently",
  mainStackLabel: "Main stack",
  linksLabel: "Links",
  stack: "Tech stack",
  experience: "Experience",
  education: "Education",
  spokenLanguages: "Languages",
  contactTitle: "Get in touch",
  name: "Name",
  email: "Email",
  message: "Message",
  send: "Send",
  sending: "Sending",
  success: "Message sent, thanks for reaching out",
  error: "Your message could not be sent, try again",
  rights: "All rights reserved.",
  tools: "Tools",
  visit: "Visit site",
  inProgress: "In development",
  switchLanguage: "Mudar para português",
  financializeDescription:
    "Monthly finance tracker with user accounts, bills, income, spending categories and analysis charts.",
  energyTitle: "Energy usage",
  energyDescription:
    "Dashboard for Tuya smart plug consumption, with ranking, cost projection and hourly and daily charts.",
  tabnewsDescription: "An implementation of TabNews, built as a study project for curso.dev.",
}

const dictionaries = { pt, en }
type Language = keyof typeof dictionaries

const LanguageContext = createContext({ language: "pt" as Language, t: pt, toggleLanguage: () => {} })

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // O HTML estático sai em português; a preferência do visitante é aplicada no navegador.
  const [language, setLanguage] = useState<Language>("pt")

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem("language")
    } catch {}
    if (saved === "pt" || saved === "en") setLanguage(saved)
    else if (!navigator.language.toLowerCase().startsWith("pt")) setLanguage("en")
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en"
  }, [language])

  function toggleLanguage() {
    const next = language === "pt" ? "en" : "pt"
    setLanguage(next)
    try {
      localStorage.setItem("language", next)
    } catch {}
  }

  return (
    <LanguageContext.Provider value={{ language, t: dictionaries[language], toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)

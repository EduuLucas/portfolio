"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

const pt = {
  about: "Sobre",
  projects: "Projetos",
  contact: "Contato",
  resume: "Currículo",
  headline: "Desenvolvedor Full Stack",
  intro:
    "Construo experiências digitais com tecnologias modernas, com foco em soluções elegantes para problemas complexos.",
  contactTitle: "Entre em contato",
  name: "Nome",
  email: "Email",
  message: "Mensagem",
  send: "Enviar",
  sending: "Enviando...",
  success: "Mensagem enviada. Obrigado pelo contato!",
  error: "Não foi possível enviar. Tente novamente.",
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
  headline: "Full Stack Developer",
  intro:
    "Building digital experiences with modern technologies. Focused on creating elegant solutions to complex problems.",
  contactTitle: "Get in touch",
  name: "Name",
  email: "Email",
  message: "Message",
  send: "Send",
  sending: "Sending...",
  success: "Message sent. Thanks for reaching out!",
  error: "Your message could not be sent. Please try again.",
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

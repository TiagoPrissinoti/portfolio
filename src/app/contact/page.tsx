"use client"

import { Button } from "@/components/ui/button"
import { Container } from "@/components/container"
import { PageWrapper } from "@/components/page-wrapper"
import { Github, Linkedin, Mail, Copy, Check } from "lucide-react"
import { useState } from "react"
import { siteConfig } from "@/lib/site"

export default function ContactPage() {
  const [copied, setCopied] = useState(false)
  const email = siteConfig.email

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  const emailUrl = `mailto:${email}?subject=${encodeURIComponent("Contato via Portfólio")}`

  return (
    <PageWrapper>
      <section className="py-16 sm:py-24">
        <Container>
          <div className="space-y-16">
            <header className="mx-auto max-w-2xl space-y-4 text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Vamos conversar?
              </h1>
              <p className="text-muted-foreground text-lg">
                Entre em contato para conversar sobre projetos e oportunidades em desenvolvimento de software.
              </p>
            </header>

            <div className="mx-auto flex max-w-sm flex-col gap-4">
              
              {/* Opção Principal: Escrever e-mail */}
              <Button asChild size="lg" className="group h-14 shadow-md transition-all hover:shadow-lg">
                <a 
                  href={emailUrl}
                  className="flex items-center justify-center gap-3 text-base"
                >
                  <Mail className="h-5 w-5" />
                  Escrever e-mail
                </a>
              </Button>

              {/* Opção de Segurança: Copiar E-mail */}
              <Button 
                variant="outline" 
                size="lg" 
                onClick={copyToClipboard}
                className={`flex items-center justify-center gap-3 h-14 border-dashed transition-all duration-300 ${
                  copied ? "border-green-600 bg-green-50 text-green-800 dark:bg-green-950/30 dark:text-green-300" : ""
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-5 w-5 animate-in zoom-in" />
                    <span>E-mail copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5 text-muted-foreground" />
                    <span>Copiar endereço</span>
                  </>
                )}
              </Button>
              <span role="status" className="sr-only">{copied ? "E-mail copiado." : ""}</span>

              <div className="grid grid-cols-1 gap-4 pt-2 min-[360px]:grid-cols-2">
                <Button asChild variant="secondary" size="lg" className="group hover:bg-foreground hover:text-background transition-colors">
                  <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Github className="h-5 w-5" />
                    GitHub
                  </a>
                </Button>

                <Button asChild variant="secondary" size="lg" className="group hover:bg-[#0077b5] hover:text-white transition-colors">
                  <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Linkedin className="h-5 w-5" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>

            <footer className="text-center space-y-2 pt-8">
              <p className="text-sm text-muted-foreground">
                Você também pode escrever para {siteConfig.email}
              </p>
              <div className="h-1 w-12 bg-border mx-auto rounded-full" />
            </footer>
          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}

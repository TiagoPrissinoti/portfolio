"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Container } from "@/components/container"
import { motion } from "framer-motion"
import { ArrowRight, Github, MapPin } from "lucide-react"
import { siteConfig } from "@/lib/site"

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-muted via-transparent to-transparent" />

      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="max-w-4xl space-y-10"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {siteConfig.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {siteConfig.location}
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-6">
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
              {siteConfig.role}
            </p>
            <h1 className="max-w-3xl text-[2.75rem] font-extrabold leading-[1.05] tracking-[-0.045em] min-[360px]:text-5xl sm:text-7xl">
              Construo produtos web do front-end ao back-end.
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Sou {siteConfig.name}, formado em {siteConfig.education.course} pela UNIUBE.
              Desenvolvo aplicações web, integro sistemas e automatizo processos com inteligência artificial.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <Button size="lg" asChild className="rounded-full px-7">
              <Link href="/projects" className="flex items-center gap-2">
                Ver projetos
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild className="rounded-full px-7">
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-x-6 gap-y-3 border-t pt-8">
              {siteConfig.stack.map((tech) => (
                  <span key={tech} className="font-mono text-sm font-semibold tracking-wide text-muted-foreground">
                    {tech}
                  </span>
              ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com Tiago Simari para oportunidades e projetos de desenvolvimento.",
}

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}

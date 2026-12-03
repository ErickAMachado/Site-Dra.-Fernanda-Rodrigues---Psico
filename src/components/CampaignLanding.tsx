import Image from "next/image";
import { CheckCircle2, ChevronDown, HeartHandshake, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { CampaignContent } from "@/lib/campaignContent";
import { siteContent } from "@/lib/content";
import { getWhatsAppUrl } from "@/lib/supabaseClient";

const navLinks = [
  { href: "#sobre", label: "Sobre mim" },
  { href: "#areas", label: "Atendimento" },
  { href: "#abordagem", label: "Como trabalho" },
  { href: "#contato", label: "Contato" },
];

// One shared layout keeps both campaign destinations structurally identical.
export default function CampaignLanding({ content }: { content: CampaignContent }) {
  const whatsappUrl = getWhatsAppUrl(content.message);
  const assessmentUrl = getWhatsAppUrl("Olá, Fernanda! Gostaria de entender como funciona a avaliação neuropsicológica.");

  function ContactLink({ className = "" }: { className?: string }) {
    return (
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`btn-primary ${className}`}>
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        {content.cta}
      </a>
    );
  }

  return (
    <div className="campaign-page">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-white focus:p-4">
        Pular para o conteúdo
      </a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="section-container flex min-h-20 items-center justify-between gap-4 py-3">
          {/* A full navigation reinitializes the existing consent-based page measurement. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="shrink-0 text-sm font-semibold tracking-tight sm:text-base" aria-label="Fernanda Rodrigues — site principal">
            {siteContent.psychologistName}
            <span className="mt-1 block text-sm font-normal text-muted">Psicóloga · {siteContent.registration}</span>
          </a>
          <nav aria-label="Navegação da página" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => <li key={link.href}><a href={link.href} className="text-sm text-muted hover:text-foreground">{link.label}</a></li>)}
            </ul>
          </nav>
          <a href="#contato" className="btn-secondary px-4">Contato</a>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section id="inicio" className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute top-10 -left-20 h-72 w-72 rounded-full bg-secondary/60 blur-3xl" />
            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
          </div>
          <div className="section-container relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-border bg-white/80 px-4 py-2 text-sm font-medium text-foreground">{content.label}</p>
              <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">{content.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{content.description}</p>
              <p className="mt-5 text-base font-medium text-foreground">{content.modality}</p>
              <div className="mt-8 flex flex-col items-start gap-4">
                <ContactLink />
                <a href="#sobre" className="text-sm font-medium text-muted underline underline-offset-4 hover:text-foreground">Conhecer meu trabalho</a>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="soft-card overflow-hidden p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-secondary/40">
                  <Image src="/Fernanda-foto-site.png" alt="Fernanda Rodrigues, psicóloga" fill sizes="(max-width: 1023px) 90vw, 42vw" className="object-cover object-top" priority />
                </div>
                <figcaption className="px-3 py-4">
                  <p className="text-base font-semibold">{siteContent.psychologistName}</p>
                  <p className="mt-1 text-sm text-muted">Psicóloga · {siteContent.registration}</p>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        <section id="areas" className="bg-white/60 py-16 sm:py-24">
          <div className="section-container">
            <h2 className="section-title max-w-2xl">{content.services.title}</h2>
            <p className="section-subtitle">{content.services.intro}</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.services.items.map((item) => (
                <article key={item.title} className="soft-card">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="py-16 sm:py-24">
          <div className="section-container grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="section-title">Um pouco sobre mim</h2>
              <p className="section-subtitle">{content.about}</p>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="mt-6 inline-block text-base font-medium underline underline-offset-4 hover:text-muted">Conhecer o site da Fernanda</a>
            </div>
            <div className="soft-card bg-gradient-to-br from-white to-secondary/30">
              <p className="text-lg font-semibold">{siteContent.psychologistName}</p>
              <p className="mt-2 text-base text-muted">Psicóloga · {siteContent.registration}</p>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-relaxed">
                <li>Terapia Cognitivo-Comportamental (TCC)</li>
                <li>{content.modality}</li>
                <li>Atendimentos particulares</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="abordagem" className="bg-white/60 py-16 sm:py-24">
          <div className="section-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div><h2 className="section-title">Como trabalho</h2><p className="section-subtitle">{content.approach.text}</p></div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {content.approach.items.map((item) => (
                <li key={item} className="soft-card flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary-dark" aria-hidden="true" />
                  <span className="text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="cuidado" className="py-16 sm:py-24">
          <div className="section-container">
            <div className="soft-card bg-gradient-to-br from-primary/10 via-white to-secondary/40 p-6 sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.8fr]">
                <div>
                  <p className="mb-5 flex items-center gap-2 text-sm font-medium"><HeartHandshake className="h-5 w-5 shrink-0" aria-hidden="true" />{content.focus.label}</p>
                  <h2 className="section-title">{content.focus.title}</h2>
                  <p className="section-subtitle">{content.focus.text}</p>
                </div>
                <p className="rounded-2xl border border-border bg-white/80 p-6 text-base leading-relaxed text-muted">{content.focus.aside}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="avaliacao-neuropsicologica" className="border-y border-border bg-white/60 py-16 sm:py-20">
          <div className="section-container grid items-center gap-8 lg:grid-cols-[1.4fr_0.8fr]">
            <div><h2 className="section-title">Avaliação neuropsicológica</h2><p className="section-subtitle">{content.assessment}</p></div>
            <div className="lg:justify-self-end"><a href={assessmentUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">Conversar sobre a avaliação</a></div>
          </div>
        </section>

        <section id="faq" className="py-16 sm:py-24">
          <div className="section-container max-w-3xl">
            <h2 className="section-title">Dúvidas antes de começar</h2>
            <div className="mt-10 space-y-4">
              {content.faq.map((item) => (
                <details key={item.question} className="group soft-card p-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-5 text-base font-medium [&::-webkit-details-marker]:hidden">
                    {item.question}<ChevronDown className="h-5 w-5 shrink-0 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-6 pb-6 text-base leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="bg-secondary/30 py-16 sm:py-24">
          <div className="section-container max-w-3xl text-center">
            <h2 className="section-title">{content.contact.title}</h2>
            <p className="section-subtitle mx-auto">{content.contact.text}</p>
            <ContactLink className="mt-8" />
            <p className="mt-5 text-sm text-muted">Atendimentos particulares · {content.modality}</p>
          </div>
        </section>
      </main>
      <Footer description={`${content.label}. ${content.modality}.`} />
      <WhatsAppButton message={content.message} />
    </div>
  );
}

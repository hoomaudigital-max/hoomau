import { useMemo, useState, type CSSProperties } from "react";
import { BadgeCheck, CircleDollarSign, Globe, Rocket, Zap } from "lucide-react";
import heroMockup from "@/assets/hero-mockup-hoomau.png";
import hoomauLogoBg from "@/assets/hoomau-logo-bg.jpg";
import LeadAiChatWidget from "@/components/landing/LeadAiChatWidget";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const quickBenefits = [
  "Página estratégica pensada para gerar clientes",
  "Entrega rápida em até 24h",
  "1 ano de hospedagem gratuito",
  "Estrutura ideal para tráfego pago",
];

const opportunityBenefits = [
  "Transformar visitantes em clientes com mais previsibilidade",
  "Passar mais confiança e profissionalismo desde o primeiro clique",
  "Aumentar suas vendas com uma oferta mais clara",
  "Facilitar campanhas de tráfego pago com página pronta para conversão",
];

const delivers = [
  { title: "Landing Page Profissional", description: "Página estratégica pensada para gerar clientes todos os dias." },
  { title: "Entrega em Até 24h", description: "Após o envio das informações, seu projeto entra em produção imediata." },
  { title: "Hospedagem Gratuita", description: "Você começa com 1 ano de hospedagem incluso, sem custo adicional." },
  { title: "Pronta para Tráfego Pago", description: "Estrutura ideal para transformar cliques em leads e oportunidades reais." },
];

const steps = [
  "Você garante sua landing page",
  "Envia as informações essenciais do seu negócio",
  "Nossa equipe cria sua página com foco em conversão",
  "Publicamos tudo online em até 24h",
  "Seu domínio fica no seu nome (mais segurança para sua marca)",
];

const idealFor = [
  "Empresas que querem gerar mais clientes com presença profissional",
  "Negócios que precisam vender mais sem depender só de redes sociais",
  "Profissionais que anunciam no Instagram, Facebook ou Google",
  "Quem quer captar leads e transformar interesse em venda",
];

const faqs = [
  {
    q: "A landing page fica pronta em 24h?",
    a: "Sim. Após o envio de todo material necessário, sua landing page é entregue em até 24 horas.",
  },
  {
    q: "Quanto custa e como funciona o pagamento?",
    a: "O investimento é de R$597, com opção de parcelamento em até 12x no cartão.",
  },
  {
    q: "O que está incluso no serviço?",
    a: "Criação da landing page profissional, estrutura de conversão, publicação online, 1 ano de hospedagem gratuita e suporte inicial.",
  },
  {
    q: "Preciso ter domínio?",
    a: "Sim. O domínio precisa ficar no nome do cliente para garantir total propriedade e segurança da marca.",
  },
  {
    q: "Posso usar para anúncios?",
    a: "Sim. A página é estruturada para tráfego pago e pensada para transformar cliques em leads e vendas.",
  },
  {
    q: "Vocês fazem gestão de tráfego também?",
    a: "Sim. Também oferecemos gestão de tráfego, estratégias de marketing e otimização de conversão.",
  },
];

const HoomauLandingPage = () => {
  const [spot, setSpot] = useState({ x: 70, y: 28 });

  const spotlightStyle = useMemo(
    () =>
      ({
        "--spot-x": `${spot.x}%`,
        "--spot-y": `${spot.y}%`,
      }) as CSSProperties,
    [spot],
  );

  return (
    <main className="relative overflow-hidden">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <p className="font-display text-base md:text-lg">HO&apos;OMAU Marketing Digital</p>
          <Button asChild className="cta-neon rounded-full px-5">
            <a href="https://pay.kiwify.com.br/PxSs9S1" target="_blank" rel="noreferrer">QUERO MINHA LANDING PAGE</a>
          </Button>
        </div>
      </header>

      <section
        className="section-wrap relative bg-hero-fade"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          setSpot({ x, y });
        }}
      >
        <div className="spotlight-layer absolute inset-0" style={spotlightStyle} aria-hidden />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              <Rocket className="h-3.5 w-3.5 text-electric" /> Alta conversão
            </p>
            <h1 className="text-balance font-body text-4xl font-extrabold leading-[1.05] md:text-6xl">
              Crie uma Landing Page Profissional{" "}
              <span className="bg-brand-gradient bg-clip-text text-transparent">Que Vende Todos os Dias</span> — Mesmo Que Você Ainda Não Tenha Site
            </h1>
            <p className="section-copy mt-5 max-w-2xl text-base md:text-xl">
              Desenvolvemos sua página de vendas completa em até 24 horas, pronta para captar leads ou fechar vendas — com 1 ano de hospedagem gratuita.
            </p>

            <ul className="mt-8 space-y-3">
              {quickBenefits.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm md:text-base">
                  <BadgeCheck className="h-5 w-5 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="cta-neon rounded-full px-8">
                <a href="https://pay.kiwify.com.br/PxSs9S1" target="_blank" rel="noreferrer">QUERO MINHA LANDING PAGE AGORA</a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Investimento único de R$597 (até 10x no cartão)</p>
          </div>

          <div className="neon-card animate-float p-3">
            <img
              src={heroMockup}
              alt="Mockup de notebook e celular com landing page moderna"
              loading="lazy"
              className="w-full rounded-xl border"
            />
          </div>
        </div>
      </section>

      <section className="section-wrap relative pt-8 md:pt-12">
        <img
          src={hoomauLogoBg}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-20"
        />
        <div className="pointer-events-none absolute inset-0 z-0 bg-background/40" aria-hidden />
        <div className="neon-card relative z-10 mx-auto max-w-5xl">
          <h2 className="section-title">A maioria dos negócios perde clientes todos os dias por não ter uma página profissional.</h2>
          <p className="section-copy">
            Se você depende apenas de Instagram, WhatsApp ou links espalhados, provavelmente está perdendo oportunidades de venda, parecendo menos profissional que seus concorrentes e fazendo clientes desistirem antes de comprar.
          </p>
          <p className="section-copy">
            Hoje, quando alguém descobre sua empresa, a primeira coisa que ele faz é procurar uma página confiável. Sem isso, a venda simplesmente não acontece.
          </p>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Uma Landing Page bem feita pode transformar visitantes em clientes automaticamente.</h2>
        <p className="section-copy">Com uma estrutura estratégica, sua oferta ganha clareza e confiança para converter todos os dias.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {opportunityBenefits.map((item) => (
            <div key={item} className="neon-card flex items-center gap-3">
              <Zap className="h-5 w-5 text-electric" aria-hidden />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Tudo que você precisa para começar a vender online</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {delivers.map((item) => (
            <article key={item.title} className="neon-card">
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Como funciona a criação da sua Landing Page</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <article key={step} className="neon-card flex gap-4">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-primary-foreground">
                {index + 1}
              </span>
              <p className="pt-1">{step}</p>
            </article>
          ))}
        </div>
        <div className="neon-card mt-6">
          <h3 className="text-xl">Domínio</h3>
          <p className="mt-2 text-muted-foreground">
            O domínio não está incluso pois precisa ficar no nome do cliente. Custo médio aproximado: R$40 por ano.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Pode ser comprado em Registro.br, Hostinger ou GoDaddy.</p>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Essa Landing Page é ideal para:</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {idealFor.map((item) => (
            <div key={item} className="neon-card flex items-center gap-3">
              <BadgeCheck className="h-5 w-5 text-primary" aria-hidden />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Quanto custaria criar isso separadamente?</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="neon-card">
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center justify-between"><span>Landing page profissional</span><strong className="text-foreground">R$1.000 – R$3.000</strong></li>
              <li className="flex items-center justify-between"><span>Hospedagem anual</span><strong className="text-foreground">~R$360</strong></li>
              <li className="flex items-center justify-between"><span>Configuração</span><strong className="text-foreground">~R$200</strong></li>
              <li className="mt-4 border-t pt-4 text-lg text-foreground">Total aproximado: <strong>R$1.500+</strong></li>
            </ul>
          </article>
          <article className="neon-card border-primary/50">
            <p className="text-sm uppercase tracking-[0.2em] text-primary">Oferta atual</p>
            <p className="mt-4 flex items-center gap-2 text-3xl md:text-4xl"><CircleDollarSign className="h-8 w-8 text-primary" />R$597</p>
            <p className="mt-2 text-muted-foreground">ou até 10x no cartão</p>
            <Button asChild className="cta-neon mt-6 w-full rounded-full" size="lg">
              <a href="https://pay.kiwify.com.br/PxSs9S1" target="_blank" rel="noreferrer">GARANTIR AGORA</a>
            </Button>
          </article>
        </div>
      </section>

      <section id="oferta" className="section-wrap pt-0">
        <div className="neon-card border-primary/50 text-center">
          <h2 className="section-title">Tenha sua Landing Page profissional em até 24 horas</h2>
          <div className="mt-8 grid gap-4 text-left md:grid-cols-2">
            {[
              "landing page profissional",
              "estrutura pensada para conversão",
              "publicação online",
              "hospedagem grátis por 1 ano",
              "suporte inicial",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border bg-secondary/40 p-4">
                <BadgeCheck className="h-5 w-5 text-electric" aria-hidden />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap pt-0 text-center">
        <h2 className="section-title">QUERO MINHA LANDING PAGE</h2>
        <p className="section-copy mx-auto max-w-xl">Apenas R$597 ou até 10x no cartão</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="cta-neon rounded-full px-10">
            <a href="https://pay.kiwify.com.br/PxSs9S1" target="_blank" rel="noreferrer">QUERO MINHA LANDING PAGE</a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-10">
            <a href="https://wa.me/5521994688431" target="_blank" rel="noreferrer">
              FALAR NO WHATSAPP
            </a>
          </Button>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title text-center">FAQ</h2>
        <Accordion type="single" collapsible className="mx-auto mt-8 w-full max-w-4xl space-y-3">
          {faqs.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="neon-card border-b-0 px-6 py-2">
              <AccordionTrigger className="text-left hover:no-underline">{item.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <footer className="border-t border-border/80 py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} HO&apos;OMAU Marketing Digital</p>
          <p className="flex items-center gap-2"><Globe className="h-4 w-4 text-electric" />Landing pages profissionais para escalar resultados.</p>
        </div>
      </footer>

      <LeadAiChatWidget />
    </main>
  );
};

export default HoomauLandingPage;

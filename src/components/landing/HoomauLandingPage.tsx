import { useMemo, useState, type CSSProperties } from "react";
import { BadgeCheck, CircleDollarSign, Globe, Quote, Zap } from "lucide-react";
import heroConversao from "@/assets/hero-hoomau-conversao.png";
import hoomauLogoBg from "@/assets/hoomau-logo-bg.jpg";
import LeadAiChatWidget from "@/components/landing/LeadAiChatWidget";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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

const testimonials = [
  { name: "Carla Mendes", quote: "Recebi minha página no mesmo dia e já comecei a captar contatos com mais consistência." },
  { name: "Ricardo Alves", quote: "A estrutura ficou clara e profissional, meus anúncios começaram a converter melhor." },
  { name: "Fernanda Costa", quote: "Antes eu perdia clientes no direct, agora eles chegam mais decididos pelo site." },
  { name: "Bruno Teixeira", quote: "Processo rápido, atendimento ótimo e resultado visível já na primeira campanha." },
  { name: "Patrícia Nogueira", quote: "Minha oferta ficou muito mais forte, e as mensagens no WhatsApp aumentaram." },
  { name: "Leandro Martins", quote: "Visual impecável e copy direta, senti mais autoridade na apresentação do serviço." },
  { name: "Juliana Ribeiro", quote: "Investimento que se pagou rápido, finalmente tenho uma página que vende de verdade." },
  { name: "André Farias", quote: "Em poucos dias já tive leads mais qualificados entrando pelo formulário." },
  { name: "Vanessa Lima", quote: "Ficou exatamente como eu precisava para escalar tráfego pago com segurança." },
  { name: "Gustavo Barros", quote: "Entrega veloz e resultado prático: mais contatos e mais reuniões fechadas." },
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
          <div className="text-center leading-tight">
            <p className="font-display text-base md:text-lg">HO&apos;OMAU</p>
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground md:text-xs">Marketing Digital</p>
          </div>
          <Button asChild size="sm" className="cta-neon rounded-full px-3 text-[11px] md:px-4 md:text-xs">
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
        <div className="relative mx-auto max-w-6xl">
          <div className="neon-card p-3">
            <img
              src={heroConversao}
              alt="Landing page de alta conversão em notebook com destaque para geração de clientes"
              loading="lazy"
              className="w-full rounded-xl border animate-hero-pulse motion-reduce:animate-none"
            />
          </div>

          <div className="mt-6 space-y-4 text-center">
              <p className="section-copy mx-auto max-w-4xl">
                Desenvolvemos sua página de vendas completa em até 24 horas, pronta para captar leads ou fechar vendas —{" "}
                <span className="font-extrabold text-accent">com 1 ano de hospedagem gratuita</span>.
              </p>

            <div className="mx-auto grid max-w-3xl gap-2 text-left sm:grid-cols-2">
              {[
                "Página profissional pronta para conversão",
                "Entrega rápida (até 24h)",
                "Hospedagem grátis por 1 ano",
                "Parcelamento em até 12x",
              ].map((item) => (
                <div key={item} className="neon-card flex items-center gap-2 p-2.5">
                  <BadgeCheck className="h-4 w-4 text-primary" aria-hidden />
                  <p className="text-sm leading-tight">{item}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button asChild size="lg" className="cta-neon rounded-full px-8">
                <a href="https://pay.kiwify.com.br/PxSs9S1" target="_blank" rel="noreferrer">QUERO MINHA LANDING PAGE AGORA</a>
              </Button>
              <p className="mt-4 text-sm font-bold text-primary">Investimento único de R$597 (até 12x no cartão)</p>
            </div>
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
          <h2 className="section-title">Sem uma página profissional, você perde clientes todos os dias.</h2>
          <p className="section-copy">
            Se você depende só de Instagram, WhatsApp ou links soltos, sua oferta perde força, sua marca parece menos confiável e muitos clientes desistem antes de falar com você.
          </p>
          <p className="section-copy">
            Hoje, quem transmite confiança e clareza na primeira visita vende mais rápido. A sua landing page faz exatamente isso.
          </p>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Uma landing page certa transforma interesse em cliente.</h2>
        <p className="section-copy">Com estrutura estratégica, sua oferta fica clara, sua marca ganha confiança e suas chances de venda aumentam.</p>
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
        <h2 className="section-title">Tudo que você precisa para gerar clientes com mais velocidade</h2>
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
        <h2 className="section-title">Como colocamos sua landing page no ar em até 24h</h2>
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
            O domínio não está incluso porque precisa ficar no nome do cliente. Custo médio aproximado: R$40 por ano.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Pode ser comprado em Registro.br, Hostinger ou GoDaddy.</p>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <h2 className="section-title">Essa landing page é ideal para:</h2>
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
        <h2 className="section-title">Quanto custaria gerar esse resultado separadamente?</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="neon-card">
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center justify-between text-muted-foreground line-through decoration-destructive/70 decoration-1"><span>Landing page profissional</span><strong className="text-foreground">R$1.000 – R$3.000</strong></li>
              <li className="flex items-center justify-between text-muted-foreground line-through decoration-destructive/70 decoration-1"><span>Hospedagem anual</span><strong className="text-foreground">~R$360</strong></li>
              <li className="flex items-center justify-between text-muted-foreground line-through decoration-destructive/70 decoration-1"><span>Configuração</span><strong className="text-foreground">~R$200</strong></li>
              <li className="mt-4 border-t pt-4 text-xl font-extrabold text-destructive line-through decoration-destructive/80 decoration-2">Total aproximado: <strong>R$2.500+</strong></li>
            </ul>
          </article>
          <article className="neon-card border-primary/50">
            <p className="text-sm uppercase tracking-[0.2em] text-primary">Oferta atual</p>
            <p className="mt-4 flex items-center gap-2 text-4xl font-extrabold md:text-5xl"><CircleDollarSign className="h-9 w-9 text-primary" /><span className="bg-brand-gradient bg-clip-text text-transparent drop-shadow-[0_0_20px_hsl(var(--primary)/0.55)]">R$597</span></p>
            <p className="mt-2 text-success">Apenas R$597 ou até 12x no cartão.</p>
            <Button asChild className="cta-neon mt-6 w-full rounded-full" size="lg">
              <a href="https://pay.kiwify.com.br/PxSs9S1" target="_blank" rel="noreferrer">GARANTIR AGORA</a>
            </Button>
          </article>
        </div>
      </section>

      <section id="oferta" className="section-wrap pt-0">
        <div className="neon-card border-primary/50 text-center">
          <h2 className="section-title">Tenha sua landing page profissional em até 24 horas</h2>
          <div className="mt-8 grid gap-4 text-left md:grid-cols-2">
            {[
              "landing page profissional pensada para gerar clientes",
              "estrutura estratégica focada em conversão",
              "publicação online rápida",
              "1 ano de hospedagem gratuita",
              "suporte inicial para começar com segurança",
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
        <p className="section-copy mx-auto max-w-xl">Apenas R$597 ou até 12x no cartão.</p>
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
        <h2 className="section-title text-center">Depoimentos de quem já colocou a página no ar</h2>
        <p className="section-copy mx-auto max-w-3xl text-center">Resultados reais de clientes que aceleraram captação e vendas com a landing page.</p>
        <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max gap-4 animate-testimonials-marquee motion-reduce:animate-none">
            {[...testimonials, ...testimonials].map((item, index) => (
              <article key={`${item.name}-${index}`} className="neon-card w-[290px] shrink-0 p-5 md:w-[340px]">
                <Quote className="h-5 w-5 text-electric" aria-hidden />
                <p className="mt-3 text-sm leading-relaxed">“{item.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-primary">{item.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap pt-0">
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
          <p>© {new Date().getFullYear()} HO&apos;OMAU Marketing Digital • Apenas R$597 ou até 12x no cartão.</p>
          <p className="flex items-center gap-2"><Globe className="h-4 w-4 text-electric" />Landing pages profissionais para gerar clientes e escalar resultados.</p>
        </div>
      </footer>

      <LeadAiChatWidget />
    </main>
  );
};

export default HoomauLandingPage;

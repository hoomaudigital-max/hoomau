import { useMemo, useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatRole = "assistant" | "user";

type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
};

const CHECKOUT_URL = "https://pay.kiwify.com.br/PxSs9S1";
const WHATSAPP_URL = "https://wa.me/5521994688431";

const starterMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "Oi! Sou a IA da HO'OMAU 👋 Posso tirar suas dúvidas e te ajudar a decidir rápido. Se quiser, já te envio checkout e WhatsApp.",
  },
];

const knowledgeBase = [
  {
    keywords: ["o que exatamente", "o que vocês fazem", "serviço"],
    answer: "Nós criamos landing pages profissionais para apresentar sua oferta com clareza, gerar credibilidade e converter visitantes em clientes.",
  },
  {
    keywords: ["o que é landing", "landing page"],
    answer: "Landing page é uma página focada em conversão: captar leads, vender produtos/serviços e performar melhor em tráfego pago.",
  },
  {
    keywords: ["preço", "valor", "custa", "597"],
    answer: `O investimento é R$597 (até 10x no cartão). Você pode garantir agora aqui: ${CHECKOUT_URL}`,
  },
  {
    keywords: ["prazo", "24h", "entrega"],
    answer: "Sim. Após o envio das informações do negócio (textos e imagens), entregamos sua landing page em até 24 horas.",
  },
  {
    keywords: ["incluso", "inclui", "inclusa", "hospedagem"],
    answer: "Inclui criação da landing page, estrutura de conversão, publicação, 1 ano de hospedagem gratuita e suporte inicial.",
  },
  {
    keywords: ["domínio", "dominio"],
    answer: "O domínio precisa ficar no seu nome. Custo médio: R$40/ano. Você pode comprar em Registro.br, Hostinger ou GoDaddy.",
  },
  {
    keywords: ["anúncio", "anuncio", "tráfego", "trafego", "ads"],
    answer: "Sim, a página é pensada para anúncios no Instagram, Facebook e Google Ads, com foco em conversão.",
  },
  {
    keywords: ["gestão", "gestao", "tráfego pago", "trafego pago"],
    answer: "Sim. Além da landing page, também oferecemos gestão de tráfego pago, estratégias de marketing e otimização de conversão.",
  },
  {
    keywords: ["texto", "copy", "logo", "identidade visual", "informações", "informacoes"],
    answer: "Se você ainda não tiver tudo pronto, te orientamos no envio do essencial: nome da empresa, oferta, público, textos (se tiver), imagens e logo (se tiver).",
  },
];

const getAssistantReply = (question: string) => {
  const normalized = question.toLowerCase();
  const match = knowledgeBase.find((item) => item.keywords.some((keyword) => normalized.includes(keyword)));

  if (match) return match.answer;

  return `Posso te ajudar com preço, prazo, domínio e anúncios. Se já quiser avançar: Checkout ${CHECKOUT_URL} ou WhatsApp ${WHATSAPP_URL}`;
};

const LeadAiChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const sendMessage = () => {
    const value = input.trim();
    if (!value) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: value,
    };

    const assistantMessage: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: getAssistantReply(value),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  return (
    <>
      <div className="fixed bottom-5 right-4 z-50 md:bottom-7 md:right-7">
        {open && (
          <section className="mb-3 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border bg-card/95 p-4 shadow-neon backdrop-blur-md">
            <header className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden /> IA de Conversão
                </p>
                <h3 className="mt-1 text-lg">Assistente HO&apos;OMAU</h3>
                <p className="text-xs text-muted-foreground">Respostas rápidas para te ajudar a decidir.</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Fechar chat">
                <X className="h-4 w-4" aria-hidden />
              </Button>
            </header>

            <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={message.role === "assistant" ? "rounded-xl bg-secondary/80 p-3 text-sm" : "rounded-xl bg-primary/20 p-3 text-sm"}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ex: prazo, valor, domínio..."
                aria-label="Digite sua dúvida"
              />
              <Button onClick={sendMessage} disabled={!canSend} className="cta-neon" aria-label="Enviar mensagem">
                <Send className="h-4 w-4" aria-hidden />
              </Button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <Button asChild variant="secondary" className="rounded-full">
                <a href="#oferta">Ver oferta</a>
              </Button>
              <Button asChild variant="secondary" className="rounded-full">
                <a href="https://wa.me/?text=Ol%C3%A1%2C%20quero%20minha%20landing%20page%20profissional%20da%20HO%27OMAU!" target="_blank" rel="noreferrer">
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </section>
        )}

        <Button
          onClick={() => setOpen((prev) => !prev)}
          className="cta-neon h-14 w-14 rounded-full shadow-electric"
          aria-label={open ? "Fechar assistente de IA" : "Abrir assistente de IA"}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <MessageCircle className="h-6 w-6" aria-hidden />}
        </Button>

        {!open && (
          <p className="mt-2 inline-flex items-center gap-1 rounded-full border bg-card/85 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <Bot className="h-3.5 w-3.5 text-electric" aria-hidden /> Tire dúvidas com IA
          </p>
        )}
      </div>
    </>
  );
};

export default LeadAiChatWidget;

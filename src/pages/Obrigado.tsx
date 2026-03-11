import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const publicoOptions = ["Empresas", "Pessoas físicas", "Mulheres", "Homens", "Jovens", "Idosos"];
const objetivoOptions = [
  "Entrar em contato no WhatsApp",
  "Comprar um produto",
  "Pedir orçamento",
  "Agendar serviço",
  "Capturar leads",
  "Outro",
];
const provasOptions = [
  "Depoimentos de clientes",
  "Fotos de trabalhos realizados",
  "Antes e depois",
  "Número de clientes atendidos",
];

const Obrigado = () => {
  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container mx-auto max-w-4xl space-y-8 px-4">
        <header className="rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Pagamento confirmado</p>
          <h1 className="mt-2 text-3xl font-bold text-foreground">Obrigado pela confiança!</h1>
          <p className="mt-3 text-muted-foreground">
            Preencha o formulário abaixo para iniciarmos sua landing page com velocidade e precisão.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-8">
              <a href="https://wa.me/5521994688431" target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8">
              <Link to="/">Voltar para o site</Link>
            </Button>
          </div>
        </header>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-2xl font-semibold text-foreground">Formulário para criação de landing page</h2>
          <form className="mt-6 space-y-8">
            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">1️⃣ Informações básicas do negócio</legend>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="empresa">Nome da empresa</Label>
                  <Input id="empresa" name="empresa" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="responsavel">Nome da pessoa responsável</Label>
                  <Input id="responsavel" name="responsavel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone / WhatsApp principal</Label>
                  <Input id="telefone" name="telefone" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input id="instagram" name="instagram" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="site">Site (se tiver)</Label>
                  <Input id="site" name="site" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cidade">Cidade / Estado</Label>
                  <Input id="cidade" name="cidade" />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">2️⃣ Sobre o negócio</legend>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="o-que-vende">O que sua empresa vende?</Label>
                  <Textarea id="o-que-vende" name="o-que-vende" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="produto-principal">Qual é o principal produto ou serviço?</Label>
                  <Input id="produto-principal" name="produto-principal" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diferencial">Qual é o diferencial da sua empresa?</Label>
                  <Textarea id="diferencial" name="diferencial" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tempo-mercado">Há quanto tempo você trabalha com isso?</Label>
                  <Input id="tempo-mercado" name="tempo-mercado" />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">3️⃣ Público alvo</legend>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {publicoOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-foreground">
                    <input type="checkbox" name="publico" value={option} className="h-4 w-4 rounded border-input" />
                    {option}
                  </label>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="publico-explicacao">Explique melhor seu público</Label>
                <Textarea id="publico-explicacao" name="publico-explicacao" />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">4️⃣ Objetivo da Landing Page</legend>
              <p className="text-sm text-muted-foreground">O que você quer que o visitante faça na página?</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {objetivoOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-foreground">
                    <input type="checkbox" name="objetivo" value={option} className="h-4 w-4 rounded border-input" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">5️⃣ Informações do produto ou serviço</legend>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="nome-produto">Nome do produto/serviço principal</Label>
                  <Input id="nome-produto" name="nome-produto" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preco">Preço</Label>
                  <Input id="preco" name="preco" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parcelas">Se parcelado, em quantas vezes?</Label>
                  <Input id="parcelas" name="parcelas" />
                </div>
              </div>
              <div className="space-y-3">
                <Label>Forma de pagamento</Label>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { value: "pix", label: "Pix" },
                    { value: "cartao", label: "Cartão" },
                    { value: "parcelamento", label: "Parcelamento" },
                  ].map((item) => (
                    <label key={item.value} className="flex items-center gap-2 text-sm text-foreground">
                      <input type="checkbox" name="pagamento" value={item.value} className="h-4 w-4 rounded border-input" />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="garantia">Existe garantia?</Label>
                  <Input id="garantia" name="garantia" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bonus">Existe algum bônus?</Label>
                  <Input id="bonus" name="bonus" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="promocao">Existe alguma promoção?</Label>
                  <Input id="promocao" name="promocao" />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">6️⃣ Problema que você resolve</legend>
              <div className="space-y-2">
                <Label htmlFor="problema">Qual problema seu produto resolve?</Label>
                <Textarea id="problema" name="problema" placeholder="Ex.: emagrecimento, guincho rápido, criação de site..." />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">7️⃣ Benefícios principais</legend>
              <div className="space-y-2">
                <Label htmlFor="beneficios">Liste 3 a 5 benefícios do seu produto ou serviço</Label>
                <Textarea id="beneficios" name="beneficios" placeholder="• rápido&#10;• barato&#10;• atendimento 24h" />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">8️⃣ Provas e confiança</legend>
              <p className="text-sm text-muted-foreground">Você possui:</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {provasOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-foreground">
                    <input type="checkbox" name="provas" value={option} className="h-4 w-4 rounded border-input" />
                    {option}
                  </label>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="provas-envio">Envie tudo que tiver</Label>
                <Textarea id="provas-envio" name="provas-envio" />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">9️⃣ Materiais da página</legend>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="logo">Logo da empresa</Label>
                  <Input id="logo" name="logo" type="file" accept="image/*" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fotos">Fotos do serviço/produto</Label>
                  <Input id="fotos" name="fotos" type="file" accept="image/*" multiple />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="videos">Vídeos (se tiver)</Label>
                  <Input id="videos" name="videos" type="file" accept="video/*" multiple />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="cores">Cores que prefere usar no site</Label>
                  <Input id="cores" name="cores" placeholder="Ex.: azul e branco" />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">🔟 Informações de contato</legend>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="whats-pagina">WhatsApp que aparecerá na página</Label>
                  <Input id="whats-pagina" name="whats-pagina" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endereco">Endereço (se quiser mostrar)</Label>
                  <Input id="endereco" name="endereco" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="horario">Horário de atendimento</Label>
                  <Input id="horario" name="horario" />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">11️⃣ Perguntas frequentes (FAQ)</legend>
              <div className="space-y-2">
                <Label htmlFor="faq">Liste perguntas que os clientes sempre fazem</Label>
                <Textarea id="faq" name="faq" placeholder="• Quanto custa?&#10;• Em quanto tempo fica pronto?" />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">12️⃣ Observações</legend>
              <div className="space-y-2">
                <Label htmlFor="observacoes">Existe algo importante que você quer que apareça na página?</Label>
                <Textarea id="observacoes" name="observacoes" />
              </div>
            </fieldset>

            <div className="rounded-xl border border-border bg-secondary/40 p-4 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">📎 Envio recomendado:</p>
              <p className="mt-1">Logo, fotos, vídeos, depoimentos e qualquer material da sua empresa.</p>
            </div>

            <Button type="submit" size="lg" className="w-full rounded-full">
              Enviar formulário
            </Button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Obrigado;

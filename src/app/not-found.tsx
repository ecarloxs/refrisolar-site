import { Container } from "@/components/ui/Container";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappMessages } from "@/config/contact";

export default function NotFound() {
  return (
    <Section tone="ice" className="min-h-[70vh] py-24 sm:py-32">
      <Container>
        <p className="eyebrow text-aqua-700">Erro 404</p>
        <h1 className="display-1 mt-5 max-w-[16ch] text-ink">
          Página não <em className="accent">encontrada</em>.
        </h1>
        <p className="lead mt-6 max-w-xl text-muted">
          O endereço que você abriu não existe ou foi alterado. Volte para o
          início do site ou fale direto com a equipe da Refrisolar.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" kind="primary" size="lg">
            Voltar ao início
          </ButtonLink>
          <WhatsAppButton
            message={whatsappMessages.quote}
            kind="secondary"
            size="lg"
          >
            Falar pelo WhatsApp
          </WhatsAppButton>
        </div>
      </Container>
    </Section>
  );
}

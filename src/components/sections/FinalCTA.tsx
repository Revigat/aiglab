import { ctas } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export function FinalCTA({
  title = "Sua empresa já usa IA. Agora precisa provar que a controla.",
  text = "Mapeamos sistemas, identificamos riscos, implementamos controles e geramos evidências.",
  primary = ctas.primary,
  secondary = ctas.secondary,
}: {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="cta-band relative overflow-hidden py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <SplitHeadline
            as="h2"
            mask
            className="font-display text-[2rem] text-fg sm:text-[2.6rem] lg:text-[3.1rem]"
          >
            {title}
          </SplitHeadline>
          <Reveal>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted">
              {text}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={primary.href} size="lg" arrow className="w-full sm:w-auto">
                {primary.label}
              </Button>
              <Button href={secondary.href} size="lg" variant="secondary" className="w-full sm:w-auto">
                {secondary.label}
              </Button>
            </div>
            <p className="font-misc mt-6 text-xs text-fg-subtle">
              Identificamos · Avaliamos · Controlamos · Monitoramos · Evidenciamos · Resolvemos
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

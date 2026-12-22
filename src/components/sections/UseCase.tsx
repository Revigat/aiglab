import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { UseCaseFlow } from "@/components/mockups/UseCaseFlow";

export function UseCase({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section id="caso">
      <SectionHeading
        eyebrow="Caso de uso: Lia"
        title="Lia responde perguntas com governança, da permissão à auditoria."
        description="A pessoa pergunta por voz ou texto. Lia consulta só o que ela pode ver, confere antes de falar e responde com a fonte à vista. Se algo for alterado, um humano confirma."
        align="center"
      />
      <Reveal delay={120} className="mt-12">
        <UseCaseFlow />
      </Reveal>
      <Reveal delay={200} className="mx-auto mt-10 max-w-3xl text-center">
        <p className="text-balance text-xl font-semibold leading-snug tracking-tight text-fg sm:text-2xl">
          Cada resposta passa por permissão, conferência e registro, com a fonte à vista.
        </p>
        {showLink && (
          <div className="mt-7">
            <Button href="/casos" variant="secondary" arrow>
              Ver casos de uso
            </Button>
          </div>
        )}
      </Reveal>
    </Section>
  );
}

import {
  User,
  MessageSquare,
  Lock,
  Search,
  ClipboardCheck,
  MessageCircle,
  UserCheck,
  ScrollText,
  CheckCircle2,
  ShieldCheck,
  Radar,
  FileSearch,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { icon: User, label: "Usuário", phrase: "Quem precisa saber" },
  { icon: MessageSquare, label: "Pergunta", phrase: "Por voz ou texto" },
  { icon: Lock, label: "Permissão de acesso", phrase: "Cada um vê o que pode", gate: true },
  { icon: Search, label: "Consulta", phrase: "Busca em dados e indicadores", ai: true },
  { icon: ClipboardCheck, label: "Conferência", phrase: "Checar antes de falar", gate: true },
  { icon: MessageCircle, label: "Resposta validada", phrase: "Com a fonte à vista", ai: true },
  { icon: UserCheck, label: "Confirmação humana", phrase: "Se algo for alterado", gate: true },
  { icon: ScrollText, label: "Auditoria", phrase: "Tudo fica registrado" },
];

const governance = [
  { icon: ScrollText, label: "Logs" },
  { icon: Lock, label: "Permissões" },
  { icon: CheckCircle2, label: "Validação" },
  { icon: UserCheck, label: "Human-in-the-loop" },
  { icon: ShieldCheck, label: "Segurança" },
  { icon: Shield, label: "LGPD" },
  { icon: Radar, label: "Monitoramento" },
  { icon: FileSearch, label: "Auditoria" },
];

const keepWord = "max-w-full hyphens-none break-normal [overflow-wrap:normal] [word-break:normal]";

export function UseCaseFlow({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* Camada de governança (moldura) */}
      <div className="rounded-3xl border border-brand-500/25 bg-brand-500/[0.03] p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand-300">
            <ShieldCheck className="size-4 shrink-0" aria-hidden /> Governance layer
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {governance.map((g) => (
              <li
                key={g.label}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-brand-500/20 bg-bg/60 px-2 py-1 text-xs text-fg-muted"
              >
                <g.icon className="size-3 shrink-0 text-brand-300" aria-hidden />
                {g.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Fluxo */}
        <ol className="window grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:p-4 xl:grid-cols-8 xl:gap-1.5">
          {steps.map((s, i) => (
            <li key={s.label} className="relative flex min-w-0 flex-col items-center">
              <div
                className={cn(
                  "flex h-full w-full min-w-0 flex-col items-center gap-2 rounded-xl border px-2 py-3 text-center",
                  s.ai
                    ? "border-brand-500/35 bg-brand-500/10"
                    : s.gate
                      ? "border-ok/35 bg-ok/[0.08]"
                      : "border-line bg-surface",
                )}
              >
                <s.icon
                  className={cn(
                    "size-4.5 shrink-0",
                    s.ai ? "text-brand-300" : s.gate ? "text-ok" : "text-fg-muted",
                  )}
                  aria-hidden
                />
                <span className={cn(keepWord, "text-xs font-medium leading-tight text-fg")}>{s.label}</span>
                <span className={cn(keepWord, "text-[11px] leading-snug text-fg-muted")}>{s.phrase}</span>
                {s.ai && (
                  <span className="font-mono text-xs uppercase tracking-wider text-brand-300">
                    AI
                  </span>
                )}
                {s.gate && (
                  <span className="font-mono text-xs uppercase tracking-wider text-ok">
                    GATE
                  </span>
                )}
              </div>
              {i < steps.length - 1 && (
                <svg
                  aria-hidden
                  className="absolute -right-2 top-1/2 hidden h-3 w-3 -translate-y-1/2 text-fg-subtle xl:block"
                  viewBox="0 0 12 12"
                >
                  <path d="M2 6h8m0 0L7 3m3 3-3 3" stroke="currentColor" strokeWidth="1.2" fill="none" />
                </svg>
              )}
            </li>
          ))}
        </ol>

        <p className={cn(keepWord, "mt-3 px-1 text-center text-sm leading-relaxed text-fg-muted")}>
          Resposta de IA com governança e registro para auditoria.
        </p>
      </div>
    </div>
  );
}

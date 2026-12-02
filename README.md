This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

As fontes são carregadas com [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (`display: swap`), sem pedido ao Google no navegador.

## Leads (`NEXT_PUBLIC_LEAD_ENDPOINT`)

O formulário de contato e o assessment enviam um `POST` JSON para `NEXT_PUBLIC_LEAD_ENDPOINT`. A variável é lida em tempo de build (prefixo `NEXT_PUBLIC_`) e precisa existir antes de `npm run build` ou `npm run dev`.

O aviso de que a solicitação foi recebida só aparece depois de uma resposta **2xx** desse endpoint. Vale Formspree, Make, Zapier ou o webhook de um CRM:

```bash
NEXT_PUBLIC_LEAD_ENDPOINT=https://formspree.io/f/xxxx npm run build
```

Sem a variável, o formulário abre o cliente de e-mail (`mailto:`) com os campos preenchidos e avisa que o envio precisa ser concluído nesse aplicativo. Nada é marcado como recebido.

## Tipografia

Quatro papéis, nas classes `font-display`, `font-misc`, `font-body` e `font-mono`:

| Papel | Classe | Fonte | Uso |
| --- | --- | --- | --- |
| Títulos | `font-display` | Teko SemiBold (600), caixa alta | h1, h2 e títulos de seção |
| Rótulos | `font-misc` | Eurostile, com Michroma no lugar | números, badges, labels, inputs, eyebrows |
| Texto | `font-body` | Spline Sans | parágrafos e interface |
| Mono | `font-mono` | JetBrains Mono | trechos técnicos e tags de código nos mockups |

O ritmo do Teko fica em `line-height: 1.05`. Mais apertado que isso (0,9) faz a cedilha de Ç cruzar o acento da linha de baixo. O padding curto do título segura o acento da primeira linha.

### Por que Michroma no lugar de Eurostile Bold

Eurostile Bold é uma fonte paga da Monotype. Os arquivos não entram neste repositório.

Entre as opções livres avaliadas:

- **Michroma**: retrabalho de Microgramma/Eurostile. O "O" é largo e quadrado (mais largo do que alto) e a largura média das capitulares fica perto de 0,88em. É o recorte mais próximo de Eurostile Bold.
- **Saira / Saira Semi Condensed** (Bold): mais estreitas (cerca de 0,59em e 0,52em) e com "O" oval. Boas para UI, longe da largura quadrada.
- **Exo 2** (Bold): geométrica, mas o "O" é circular, não quadrado.

Michroma entra como substituto. A pilha em `--font-misc` / `.font-misc` começa com `'Eurostile'` e `'Eurostile Bold'`, então uma licença instalada no sistema ou um `@font-face` com esse nome passa na frente sem trocar os componentes.

### Como usar Eurostile licenciado

1. Coloque o arquivo (de preferência woff2 do corte Bold) em `src/fonts/Eurostile-Bold.woff2`. Não faça commit de uma fonte sem licença.
2. Declare a família com o nome `Eurostile` para a pilha atual pegá-la sozinha. Em `src/app/globals.css`:

```css
@font-face {
  font-family: "Eurostile";
  src: url("../fonts/Eurostile-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

O caminho do `url()` é relativo ao CSS. Com o arquivo em `src/fonts`, `../fonts/` a partir de `src/app/globals.css` está correto.

3. Alternativa com `next/font/local`, se quiser o fallback de métricas do Next. Em `src/app/layout.tsx`:

```tsx
import localFont from "next/font/local";

const eurostile = localFont({
  src: "../fonts/Eurostile-Bold.woff2",
  weight: "700",
  display: "swap",
  variable: "--font-eurostile",
});
```

Aplique `eurostile.variable` no `<html>` e coloque `var(--font-eurostile)` logo depois de `"Eurostile"` na pilha de `.font-misc`.

Enquanto o arquivo não existir, o navegador ignora o nome `Eurostile` e usa Michroma.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

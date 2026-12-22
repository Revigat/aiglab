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

As fontes são self-hosted em `src/fonts` e carregadas com [`next/font/local`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (`display: swap`), sem pedido ao Google no build nem no navegador.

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
| Títulos | `font-display` | Newsreader | h1, h2 e títulos de seção |
| Rótulos | `font-misc` | Inter, caixa alta | números, badges, labels, eyebrows |
| Texto | `font-body` | Inter | parágrafos e interface |
| Mono | `font-mono` | JetBrains Mono | trechos técnicos e tags de código nos mockups |

### Finais rotativos do hero

`src/components/sections/HeroHeadline.tsx` guarda os textos e a marcação; `heroSignatures.ts` guarda a animação. O arquivo variável da Newsreader cobre pesos de 200 a 800, e cada final usa esse eixo de um jeito: governança assenta na linha, controle vira um controle deslizante, segurança se fecha em um bloco, custo perde peso e prova se decifra. Cada final fica 3 segundos parado (`HOLD`). O CSS descreve o estado final, que é o que aparece sem JavaScript e com `prefers-reduced-motion`.

Licenças: fontes sob SIL OFL 1.1 (`OFL.txt` em cada pasta de `src/fonts`); GSAP sob a [licença padrão gratuita](https://gsap.com/standard-license), que permite uso comercial.

A identidade visual usa fundo branco, superfícies cinza-claro e verde esmeralda, com fotografia editorial em preto e branco nas composições principais.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

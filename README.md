# CloudDesk - Landing Page

Uma landing page moderna e completa para o SaaS fictício CloudDesk, construída com Next.js 14, TailwindCSS e Framer Motion.

## 🚀 Características

- ✨ Design moderno e elegante estilo startups 2024
- 🌓 Modo claro/escuro totalmente funcional
- 📱 100% responsivo
- 🎭 Animações suaves com Framer Motion (scroll reveal)
- ⚡ Next.js 14 com App Router
- 🎨 TailwindCSS para estilização
- 🔥 Componentes organizados e reutilizáveis

## 📋 Seções da Landing Page

1. **Header/Navbar** - Navegação transparente com blur ao scroll
2. **Hero** - Seção principal com título impactante e CTAs
3. **Features** - 4 recursos principais com ícones e animações
4. **Pricing** - 3 planos (Free, Pro, Enterprise) com destaque visual
5. **Comparison** - Tabela comparativa de funcionalidades
6. **FAQ** - Acordeões animados com perguntas frequentes
7. **Footer** - Links organizados, redes sociais e alternância de tema

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização utilitária
- **Framer Motion** - Animações
- **next-themes** - Gerenciamento de tema
- **Lucide React** - Ícones modernos

## 📦 Instalação

1. Instale as dependências:

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

2. Execute o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🏗️ Estrutura do Projeto

```
CloudDesk/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página inicial
│   └── globals.css         # Estilos globais
├── components/
│   ├── Header.tsx          # Navbar
│   ├── Hero.tsx            # Seção hero
│   ├── Features.tsx        # Recursos
│   ├── Pricing.tsx         # Planos
│   ├── Comparison.tsx      # Comparação
│   ├── FAQ.tsx             # FAQ
│   ├── Footer.tsx          # Rodapé
│   └── ThemeProvider.tsx   # Provider de tema
├── public/                 # Arquivos estáticos
└── package.json
```

## 🎨 Personalização

### Cores

As cores principais podem ser alteradas no `tailwind.config.ts` e nos componentes. O tema usa gradientes de azul para roxo:

- Azul: `blue-600`
- Roxo: `purple-600`
- Rosa: `pink-600`

### Animações

As animações são configuradas usando Framer Motion. Você pode ajustar os tempos e efeitos nos componentes individuais.

### Conteúdo

Todo o conteúdo (textos, preços, features) está diretamente nos componentes e pode ser facilmente editado.

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## 🌐 Deploy

Esta aplicação pode ser facilmente deployada em:

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- Qualquer plataforma que suporte Next.js

## 📄 Licença

Este projeto é open source e está disponível para uso livre.

---

Desenvolvido com ❤️ usando Next.js e TailwindCSS


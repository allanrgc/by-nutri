# 🥗 By-Nutri

Um site moderno e responsivo desenvolvido em **Next.js** e **TailwindCSS**, criado para transmitir a filosofia de uma nutrição que vai além do prato.  
O projeto busca destacar os serviços da nutricionista, apresentar sua filosofia e oferecer uma experiência digital clara, objetiva e acolhedora.

---

## 🚀 Tecnologias Utilizadas
- [Next.js](https://nextjs.org/) – Framework React para aplicações modernas
- [React](https://react.dev/) – Biblioteca JavaScript para interfaces
- [TailwindCSS](https://tailwindcss.com/) – Estilização rápida e responsiva
- [TypeScript](https://www.typescriptlang.org/) – Tipagem estática para maior segurança no código

---

## 📂 Estrutura do Projeto
```
by-nutri/
│── src/
│   ├── components/        # Componentes reutilizáveis (Navbar, Footer, Seções)
│   ├── pages/             # Páginas principais do site (index, sobre, serviços, contato)
│   ├── styles/            # Arquivos de estilo global
│── public/                # Arquivos públicos (imagens, ícones, favicon)
│── package.json           # Dependências do projeto
│── tailwind.config.ts     # Configuração do TailwindCSS
│── README.md              # Documentação do projeto
```

---

## 💡 Funcionalidades
- Página inicial com apresentação da **nutricionista**  
- Seção com a **filosofia nutricional** (nutrição sem restrições e sem culpa)  
- Sessão de **serviços e atendimentos**  
- Área de **contato e informações**  

---

## 📸 Exemplo de Componente
Trecho de código exibindo a seção de **Filosofia**:

```tsx
<Image
  src=""
  alt="Foto profissional da nutricionista"
  width={400}
  height={500}
  className="rounded-lg shadow-soft object-cover"
/>

<h2 className="text-4xl font-bold text-cinza-escuro">
  Nutrição que vai além do prato.
</h2>
<p className="text-lg text-cinza-suave/80 leading-relaxed">
  Acredito numa abordagem nutricional sem restrições e sem culpa.
</p>
```

---

## ▶️ Como Rodar Localmente
1. Clone este repositório:
   ```bash
   git clone https://github.com/allanrgc/by-nutri.git
   ```
2. Acesse a pasta:
   ```bash
   cd by-nutri
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Rode o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse em: **http://localhost:3000**

---

## 📌 Melhorias Futuras
- Integração com CMS para conteúdo dinâmico
- Implementação de formulário de contato funcional
- Otimização SEO para maior alcance

---

## 👩‍⚕️ Sobre o Projeto
Este projeto foi desenvolvido com carinho para destacar o trabalho da nutricionista, trazendo uma presença online profissional e acolhedora.

---
✨ Feito com Next.js + TailwindCSS

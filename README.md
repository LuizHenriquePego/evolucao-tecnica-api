# API de Evolução Técnica

API REST em Node.js para acompanhamento de evolução técnica (usuários, projetos, tarefas, habilidades, avaliações e uploads).

## Tecnologias
* Node.js + Express
* Prisma ORM (v6) + PostgreSQL (Neon)
* Zod

## Como rodar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Crie um arquivo `.env` na raiz baseado no `.env.example` (peça as credenciais no grupo).
3. Gere o Prisma Client e suba o servidor:
   ```bash
   npx prisma generate
   npm run dev
   ```
4. Teste em `http://localhost:3000/health` (deve retornar `"database": "connected"`).

## Contribuição
A branch `main` é protegida. Crie sempre uma branch nova (`git checkout -b feat/sua-tarefa`), use prefixos nos commits (`feat:`, `fix:`, `chore:`, `docs:`) e abra um Pull Request para revisão.
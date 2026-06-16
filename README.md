# Desafio 2 — Tabularium

## Visão geral

Este desafio consiste em evoluir a API de divulgação de vagas para trabalhar com persistência em banco de dados.

No desafio anterior, os dados ficavam apenas em memória.  
Agora, a aplicação deve salvar e consultar informações em **SQLite**, com foco em modelagem de dados, estrutura de tabela e operações básicas com SQL.

A ideia aqui é começar a trabalhar com persistência real sem adicionar complexidade desnecessária de infraestrutura.

O nome **Tabularium** vem do arquivo de registros da Roma Antiga, associado ao armazenamento de documentos públicos e administrativos. Neste desafio, a API evolui: as vagas deixam de existir apenas em memória e passam a ser persistidas em SQLite, com estrutura de tabela e queries SQL escritas manualmente.

## Stack obrigatória

A implementação deve utilizar:

- Node.js
- Express
- TypeScript
- SQLite

## Objetivo

Construir uma API REST para divulgação de vagas com persistência em banco de dados, utilizando SQLite e SQL escrito manualmente.

## Implementação obrigatória

A aplicação deve expor as seguintes rotas:

- `GET /jobs`
- `GET /jobs/:id`
- `POST /jobs`
- `PATCH /jobs/:id`
- `DELETE /jobs/:id`

## Estrutura obrigatória

Cada vaga deve ter, no mínimo, os seguintes campos:

- `id`
- `title`
- `company`
- `location`
- `isOpen`

## Banco de dados

Os dados devem ser persistidos em **SQLite**.

A estrutura do banco deve ser criada pelo participante.

As operações de leitura, criação, atualização e remoção devem ser feitas com **SQL escrito manualmente**.

## Requisitos obrigatórios

Para aprovação no desafio:

- Utilizar Node.js + Express + TypeScript
- Utilizar SQLite
- Persistir os dados no banco
- Criar a estrutura do banco manualmente
- Escrever as queries manualmente
- Implementar todas as rotas obrigatórias
- Validar os dados recebidos
- Retornar HTTP status codes coerentes
- O projeto deve compilar (`npm run build`)

## Melhorias opcionais

Os itens abaixo não são obrigatórios, mas aumentam a qualidade da solução:

- campo `description`
- campo `createdAt`
- campo `updatedAt`
- filtro por status, como `GET /jobs?isOpen=true`
- busca por título ou empresa
- ordenação
- script de seed
- middleware de erro
- validação com Zod
- melhor separação entre rotas, regras e acesso a dados

## Restrições

Neste desafio, não utilizar:

- Prisma
- Sequelize
- TypeORM
- Drizzle
- query builders
- autenticação
- NestJS

## Como desenvolver e entregar

### 1. Faça um fork do repositório

Clique em **Fork** no topo desta página para criar uma cópia do repositório na sua conta do GitHub.

Depois clone o seu fork:

```bash
git clone https://github.com/seu-usuario/nome-do-repo.git
cd nome-do-repo
```

### 2. Configure o projeto

Instale as dependências:

```
npm install
```

### 3. Desenvolva a API

Implemente a API seguindo os requisitos do desafio.

A aplicação deve conter as rotas:


- `GET /jobs`
- `GET /jobs/:id`
- `POST /jobs`
- `PATCH /jobs/:id`
- `DELETE /jobs/:id`

Os dados devem ser persistidos em SQLite.

Durante o desenvolvimento, rode:

`npm run dev`

Antes de enviar, verifique os tipos:

`npm run type-check`

E confirme que o projeto compila:

`npm run build`

### 4. Envie sua solução

Abra um Pull Request do seu fork para este repositório.

No PR, descreva brevemente o que foi implementado e, se quiser, inclua observações sobre decisões tomadas na modelagem ou organização do projeto.

Após o envio, sua solução será revisada. Feedback poderá ser fornecido antes da aprovação.

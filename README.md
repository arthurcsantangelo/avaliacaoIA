# Cardápio Digital — Basilico Bistrô

Aplicação de cardápio digital demonstrativa, organizada em frontend e backend.

## Descrição

O projeto oferece uma forma simples de consultar o catálogo do Basilico Bistrô, explorar produtos por categoria e montar um carrinho antes de confirmar uma simulação de pedido. A interface reúne os produtos e preços em um só lugar e facilita a comparação e o cálculo do valor selecionado. A confirmação é apenas demonstrativa: não há envio do pedido, pagamento ou persistência de pedidos.

## Funcionalidades

- Consulta de produtos e categorias carregados pela API a partir do PostgreSQL.
- Seed inicial idempotente com seis produtos distribuídos em quatro categorias.
- Filtros do catálogo por categoria.
- Carrinho no frontend com adição e remoção de produtos e controle de quantidades.
- Cálculo de subtotais por produto e do total do carrinho.
- Validação de carrinho vazio antes da confirmação.
- Confirmação simulada, sem criar pedido no backend.
- CRUD de produtos e consulta de categorias pela API.

Os preços são representados como valores inteiros em centavos na API.

## Tecnologias

| Área | Tecnologias |
|---|---|
| Frontend | React, TypeScript, Vite, TanStack Start/Router e Tailwind CSS |
| Dependências do frontend | Bun (`frontend/bun.lock`) |
| Backend | Node.js, Express, Sequelize, `pg` e Nodemon |
| Banco de dados | PostgreSQL |
| Dependências do backend | npm (`backend/package-lock.json`) |
| Testes | Vitest no frontend e Node.js Test Runner no backend |

O projeto fixa Node.js `24.11.0` em `backend/.nvmrc`. Não há uma versão específica do PostgreSQL ou do Bun fixada nos manifests.

## Estrutura do projeto

```text
avaliacaoIA/
├── backend/
│   ├── src/
│   │   ├── config/       # conexão com o banco e dados iniciais
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── model/
│   │   ├── router/
│   │   └── service/
│   ├── test/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── documentos/          # documentação e especificações
├── frontend/
│   ├── public/images/   # imagens locais do cardápio
│   ├── src/             # rotas, componentes e lógica do frontend
│   ├── package.json
│   └── .env.example
├── prompts/             # prompts utilizados no desenvolvimento
└── README.md
```

## Pré-requisitos

- Node.js `24.11.0` (versão indicada em `backend/.nvmrc`).
- npm, incluído com Node.js.
- Bun para instalar dependências respeitando `frontend/bun.lock`.
- Uma instância PostgreSQL acessível com um banco criado para a aplicação.

## Instalação

Instale as dependências do frontend:

```powershell
cd frontend
bun install
```

Instale as dependências do backend:

```powershell
cd backend
npm ci
```

## Configuração do ambiente

Crie os arquivos locais a partir dos exemplos:

```powershell
Copy-Item frontend\.env.example frontend\.env
Copy-Item backend\.env.example backend\.env
```

No `backend/.env`, configure a conexão PostgreSQL usando `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` e `DB_SSL`. Ajuste `CORS_ORIGINS` se o frontend for servido em outro endereço. O exemplo permite `localhost:8080` e `127.0.0.1:8080`.

No `frontend/.env`, configure `VITE_API_URL` com a URL-base da API, incluindo o prefixo `/api`. Os exemplos fornecidos usam portas diferentes: `backend/.env.example` define `PORT=3001`, enquanto `frontend/.env.example` aponta para `http://localhost:3000/api`. Alinhe os valores antes de iniciar os serviços. Por exemplo, mantendo a porta `3001` do exemplo do backend:

```env
PORT=3001
```

```env
VITE_API_URL=http://localhost:3001/api
```

Os arquivos `.env` contêm configurações locais e não devem ser compartilhados ou versionados. Preencha as credenciais diretamente no arquivo local; não as inclua neste README.

## Execução local

Inicie o backend em um terminal:

```powershell
cd backend
npm run dev
```

Inicie o frontend em outro terminal. A porta `8080` corresponde aos valores padrão de CORS do exemplo do backend:

```powershell
cd frontend
bun run dev --host 127.0.0.1 --port 8080
```

Se os serviços forem executados em portas ou origens diferentes, atualize `PORT`, `VITE_API_URL` e `CORS_ORIGINS` para que correspondam.

## API

As rotas são prefixadas por `/api`.

| Método | Rota | Finalidade |
|---|---|---|
| `GET` | `/api/health` | Verifica a API e a conexão com o PostgreSQL. |
| `GET` | `/api/products` | Lista os produtos. |
| `GET` | `/api/products/:id` | Consulta um produto pelo identificador. |
| `POST` | `/api/products` | Cadastra um produto. |
| `PUT` | `/api/products/:id` | Atualiza um produto. |
| `DELETE` | `/api/products/:id` | Exclui um produto. |
| `GET` | `/api/categories` | Lista as categorias. |
| `GET` | `/api/categories/:id` | Consulta uma categoria pelo identificador. |

Não existem rotas, tabela ou persistência de pedidos. A confirmação continua sendo uma simulação mantida no frontend.

## Testes e build

Frontend:

```powershell
cd frontend
bun run test
bun run build
```

Backend:

```powershell
cd backend
npm test
```

O teste de integração do backend requer `DB_HOST`, `DB_NAME` e `DB_USER` configurados. Ele valida a conexão, as consultas, o seed e o CRUD utilizando um produto temporário que é removido ao final.
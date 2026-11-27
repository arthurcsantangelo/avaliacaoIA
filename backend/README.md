# Backend do Cardápio Digital

## Configuração local

1. Instale o Node.js 24.11.0 e execute `npm install`.
2. Copie `.env.example` para `.env` e preencha `DB_NAME`, `DB_USER` e `DB_PASSWORD` com os dados do PostgreSQL local. Não compartilhe nem versione o arquivo `.env`.
3. Inicie o backend com `npm run dev`.

O servidor usa a porta `3001` por padrão. A conexão PostgreSQL deve apontar para um banco já criado. A sincronização cria tabelas ausentes sem forçar ou alterar tabelas existentes. O seed cria apenas os registros iniciais ausentes.

## Rotas

| Método | Rota | Ação |
| --- | --- | --- |
| GET | `/api/health` | Verifica a conexão com PostgreSQL |
| GET | `/api/products` | Lista produtos |
| GET | `/api/products/:id` | Consulta produto por ID string |
| POST | `/api/products` | Cadastra produto |
| PUT | `/api/products/:id` | Atualiza produto |
| DELETE | `/api/products/:id` | Exclui produto |
| GET | `/api/categories` | Lista categorias |
| GET | `/api/categories/:id` | Consulta categoria |

O campo `price` é um inteiro em centavos. Para criar/atualizar produtos, informe `categoryId` numérico. A API serializa o ID do produto como string para compatibilidade com o carrinho.

## Testes

```sh
npm test
```

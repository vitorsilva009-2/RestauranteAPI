# Sistema de Restaurante

**PTAS3 · Projeto parcial** — Aplicação full stack para gerenciamento do cardápio de um restaurante.

**Autores:** Vitor Hugo da Silva e César Augusto Maia dos Santos

O projeto é dividido em duas partes:

| Pasta    | Descrição                                                                                       | Tecnologias                                   |
| -------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `back/`  | API REST em camadas (`routes → controllers → services → models`), com validação e persistência em JSON | Node.js, Express, zod                         |
| `front/` | Interface web com CRUD de categorias e pratos e visualização do cardápio                        | React, React Router DOM                       |

---

## Sumário

1. [Resumo do problema](#resumo-do-problema)
2. [Visão geral da arquitetura](#visão-geral-da-arquitetura)
3. [Modelo de dados](#modelo-de-dados)
4. [Requisitos funcionais](#requisitos-funcionais)
5. [Requisitos não funcionais](#requisitos-não-funcionais)
6. [Back end (API REST)](#back-end-api-rest)
7. [Front end (React)](#front-end-react)
8. [Como executar a aplicação completa](#como-executar-a-aplicação-completa)
9. [Próximos passos](#próximos-passos)

---

## Resumo do problema

Muitos restaurantes de pequeno e médio porte ainda controlam o cardápio em papel ou planilhas soltas. Isso gera preços desatualizados, pratos listados mesmo quando estão em falta, dificuldade para organizar os itens por tipo (entradas, bebidas, sobremesas etc.) e retrabalho a cada alteração.

Este sistema centraliza o gerenciamento do cardápio. O responsável pelo restaurante consegue **cadastrar, consultar, atualizar e remover categorias e pratos**, **controlar a disponibilidade** de cada item e **visualizar o cardápio organizado por categoria**, sempre atualizado. A API também pode ser consumida por qualquer outro cliente (mobile, Postman etc.).

## Visão geral da arquitetura

```
┌──────────────────┐    HTTP / JSON     ┌────────────────────────┐     ┌──────────────┐
│  Front (React)   │ ─────────────────► │  Back (Express + zod)  │ ──► │ data/db.json │
│  localhost:3000* │ ◄───────────────── │  localhost:3001/api    │     └──────────────┘
└──────────────────┘                    └────────────────────────┘
```

\* Porta padrão do React; ajuste conforme o seu ambiente e configure `CORS_ORIGIN` no back end.

## Modelo de dados

Relação **1:N**: uma categoria possui vários pratos; cada prato pertence a uma única categoria.

### Categoria

| Campo     | Tipo   | Regras                                                           |
| --------- | ------ | ---------------------------------------------------------------- |
| id        | number | gerado automaticamente (PK)                                      |
| nome      | string | obrigatório, 2–50 caracteres, único (sem diferenciar maiúsculas) |
| descricao | string | opcional, até 200 caracteres                                     |

### Prato

| Campo       | Tipo    | Regras                                                             |
| ----------- | ------- | ------------------------------------------------------------------ |
| id          | number  | gerado automaticamente (PK)                                        |
| nome        | string  | obrigatório, 2–80 caracteres                                       |
| descricao   | string  | opcional, até 300 caracteres                                       |
| preco       | number  | obrigatório, maior que zero                                        |
| disponivel  | boolean | opcional, padrão `true`                                            |
| categoriaId | number  | obrigatório (FK), deve referenciar uma categoria existente         |
| excluidoEm  | string  | preenchido pelo soft-delete (data ISO); nunca é retornado pela API |

## Requisitos funcionais

### CRUD de Categorias

| Código | Requisito                                                                                                                         |
| ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| RF01   | Cadastrar uma nova categoria (nome e descrição).                                                                                  |
| RF02   | Listar todas as categorias e consultar uma pelo id.                                                                               |
| RF03   | Editar os dados de uma categoria existente.                                                                                       |
| RF04   | Excluir uma categoria, impedindo a exclusão (`409` na API) caso existam pratos vinculados a ela (ou exibindo aviso no front end). |

### CRUD de Pratos

| Código | Requisito                                                                                                            |
| ------ | -------------------------------------------------------------------------------------------------------------------- |
| RF05   | Cadastrar um prato (nome, descrição, preço e disponibilidade), obrigatoriamente vinculado a uma categoria existente. |
| RF06   | Listar todos os pratos e consultar um pelo id, exibindo a categoria a que pertence (`id` e `nome`).                  |
| RF07   | Editar os dados de um prato, inclusive alterar sua categoria.                                                        |
| RF08   | Excluir um prato (soft-delete na API), retornando `404` se não existir; o front solicita confirmação antes de excluir. |

### Funcionalidades complementares

| Código | Requisito                                                                                              |
| ------ | ------------------------------------------------------------------------------------------------------ |
| RF09   | Filtrar a lista de pratos por categoria.                                                               |
| RF10   | Buscar pratos pelo nome.                                                                               |
| RF11   | Validar os formulários (campos obrigatórios e preço maior que zero) e exibir mensagens de erro claras. |
| RF12   | Marcar um prato como disponível ou indisponível sem precisar editá-lo por completo.                    |
| RF13   | Exibir mensagens de feedback (sucesso ou erro) após cada operação de criar, editar ou excluir.         |
| RF14   | Exibir o cardápio organizado por categoria, mostrando apenas os pratos disponíveis.                    |

## Requisitos não funcionais

| Código | Categoria           | Requisito                                                                                                          |
| ------ | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| RNF01  | Usabilidade         | Interface simples e intuitiva, permitindo que um usuário sem treinamento realize as operações de CRUD.             |
| RNF02  | Responsividade      | Adaptação a diferentes tamanhos de tela (desktop, tablet e celular).                                               |
| RNF03  | Desempenho          | Listagens e operações devem responder em até 2 segundos em condições normais de uso.                               |
| RNF04  | Compatibilidade     | Funcionar nas versões atuais de Chrome, Firefox, Edge e Safari.                                                    |
| RNF05  | Manutenibilidade    | Código organizado em componentes reutilizáveis e pastas por responsabilidade (`pages/`, `components/`, `services/`). |
| RNF06  | Tecnologia          | Front end em React, com navegação via React Router.                                                                |
| RNF07  | Persistência        | Dados mantidos entre sessões. No back end, via arquivo JSON (`data/db.json`).                                      |
| RNF08  | Confiabilidade      | Tratar erros de comunicação com a API e exibir mensagens amigáveis em vez de falhar silenciosamente.               |
| RNF09  | Acessibilidade      | Formulários com `label` associado aos campos e contraste adequado entre texto e fundo.                             |
| RNF10  | Consistência visual | Padrão visual único (cores, fontes e espaçamentos) em todas as telas.                                              |

---

## Back end (API REST)

API em **Node.js + Express** com CRUD de **Categoria** e **Prato**, organizada em camadas, com persistência inicial em **arquivo JSON** e validação com **zod**. URL base: `http://localhost:3001/api`.

### Endpoints

#### Categorias

| Método | Rota              | Descrição              | Sucesso | Erros               |
| ------ | ----------------- | ---------------------- | ------- | ------------------- |
| GET    | `/categorias`     | Lista as categorias    | `200`   | —                   |
| GET    | `/categorias/:id` | Detalha uma categoria  | `200`   | `400`, `404`        |
| POST   | `/categorias`     | Cria uma categoria     | `201`   | `400`, `409`        |
| PUT    | `/categorias/:id` | Atualiza uma categoria | `200`   | `400`, `404`, `409` |
| DELETE | `/categorias/:id` | Remove uma categoria   | `204`   | `400`, `404`, `409` |

#### Pratos

| Método | Rota                          | Descrição                     | Sucesso | Erros        |
| ------ | ----------------------------- | ----------------------------- | ------- | ------------ |
| GET    | `/pratos`                     | Lista pratos (aceita filtros) | `200`   | `400`        |
| GET    | `/pratos/:id`                 | Detalha um prato              | `200`   | `400`, `404` |
| POST   | `/pratos`                     | Cria um prato                 | `201`   | `400`        |
| PUT    | `/pratos/:id`                 | Atualiza um prato             | `200`   | `400`, `404` |
| PATCH  | `/pratos/:id/disponibilidade` | Altera só a disponibilidade   | `200`   | `400`, `404` |
| DELETE | `/pratos/:id`                 | Exclui um prato (soft-delete) | `204`   | `400`, `404` |

Parâmetros de `GET /pratos` (combináveis): `categoriaId` (número), `busca` (texto) e `disponivel` (`true` ou `false`).

#### Cardápio

| Método | Rota        | Descrição                              | Sucesso |
| ------ | ----------- | -------------------------------------- | ------- |
| GET    | `/cardapio` | Categorias com seus pratos disponíveis | `200`   |

### Exemplos

**Criar prato** — `POST /api/pratos`

```json
{
  "nome": "Torta de limão",
  "descricao": "Com merengue",
  "preco": 14.9,
  "categoriaId": 4
}
```

Resposta `201 Created`:

```json
{
  "id": 8,
  "nome": "Torta de limão",
  "descricao": "Com merengue",
  "preco": 14.9,
  "disponivel": true,
  "categoriaId": 4,
  "categoria": { "id": 4, "nome": "Sobremesas" }
}
```

**Erro de validação** — `400 Bad Request`

```json
{
  "status": 400,
  "mensagem": "Dados inválidos.",
  "erros": [
    { "campo": "preco", "mensagem": "O preço deve ser maior que zero." },
    { "campo": "categoriaId", "mensagem": "A categoria é obrigatória." }
  ]
}
```

### Tratamento de erros

Todas as respostas de erro seguem o formato `{ status, mensagem, erros? }`.

| Status | Quando ocorre                                                                            |
| ------ | ---------------------------------------------------------------------------------------- |
| `400`  | JSON malformado, id inválido, dados que violam o schema zod ou `categoriaId` inexistente |
| `404`  | Categoria, prato ou rota não encontrados                                                 |
| `409`  | Nome de categoria duplicado ou exclusão de categoria com pratos vinculados               |
| `500`  | Erro inesperado (mensagem genérica; o detalhe fica só no log do servidor)                |

### Arquitetura em camadas

```
Requisição → logger → cors → express.json → routes → valida(schema) → controller → service → model → db.js → data/db.json
                                                                                                         ↓
Resposta  ←──────────────────────────────── errorHandler (qualquer erro) ←──────────────────────────────┘
```

| Camada        | Responsabilidade                                                            |
| ------------- | --------------------------------------------------------------------------- |
| `routes`      | Liga método + URL aos middlewares e ao controller                           |
| `middlewares` | `valida(schema)`, `logger`, `notFound`, `errorHandler`                      |
| `controllers` | Lê `req`, chama o service, escolhe o status HTTP e responde                 |
| `services`    | Regras de negócio (unicidade, vínculo com categoria, soft-delete, cardápio) |
| `models`      | Acesso aos dados: consultas e gravações no JSON                             |
| `schemas`     | Regras de validação com zod                                                 |
| `db.js`       | Leitura e gravação do arquivo JSON (gravação atômica e em fila)             |

### Estrutura de pastas (back)

```
back/
├── data/
│   └── db.json                  # persistência (já traz dados de exemplo)
├── src/
│   ├── controllers/
│   │   ├── cardapio.controller.js
│   │   ├── categorias.controller.js
│   │   └── pratos.controller.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   ├── notFound.js
│   │   └── valida.js
│   ├── models/
│   │   ├── categorias.model.js
│   │   └── pratos.model.js
│   ├── routes/
│   │   ├── cardapio.routes.js
│   │   ├── categorias.routes.js
│   │   ├── pratos.routes.js
│   │   └── index.js
│   ├── schemas/
│   │   ├── categoria.schema.js
│   │   └── prato.schema.js
│   ├── services/
│   │   ├── cardapio.service.js
│   │   ├── categorias.service.js
│   │   └── pratos.service.js
│   ├── utils/
│   │   ├── AppError.js
|   |   ├──applySort.js
│   │   ├── asyncHandler.js
│   │   ├── normalizar.js
│   │   └── parseId.js
│   ├── app.js                   # monta o Express e os middlewares
│   ├── db.js                    # leitura/gravação do JSON
│   └── server.js                # sobe o servidor
├── tests/
│   └── api.test.js
├── requests.http                # requisições de exemplo
└── package.json
```

### Variáveis de ambiente

| Variável      | Padrão         | Descrição                                       |
| ------------- | -------------- | ----------------------------------------------- |
| `PORT`        | `3001`         | Porta do servidor                               |
| `CORS_ORIGIN` | `*`            | Origem permitida (ex.: `http://localhost:3000`) |
| `DB_FILE`     | `data/db.json` | Caminho do arquivo de dados                     |

### Como executar (back)

```bash
cd back

# Instalar dependências
npm install

# Iniciar em desenvolvimento (reinicia ao salvar)
npm run dev

# Iniciar normalmente
npm start
```

O servidor sobe em `http://localhost:3001/api`. Para testar, use o arquivo `requests.http` (extensão REST Client do VS Code), o Postman ou o `curl`:

```bash
curl http://localhost:3001/api/cardapio
```

---

## Front end (React)

Aplicação desenvolvida em **React** para o gerenciamento do cardápio, com CRUD de categorias e pratos, filtros, busca, validação de formulários e visualização do cardápio.

### Rotas

| Rota          | Descrição                              |
| ------------- | -------------------------------------- |
| `/categorias` | Listagem e gerenciamento de categorias |
| `/pratos`     | Listagem e gerenciamento de pratos     |
| `/cardapio`   | Visualização do cardápio por categoria |

### Tecnologias

- React
- React Router DOM
- Persistência: consumo da API do back end. O README original do front prevê `json-server` ou `localStorage` como alternativas para uso isolado.

### Como executar (front)

```bash
cd front

# Instalar dependências
npm install

# Iniciar a aplicação
npm start
```

> **Uso isolado (sem o back end):** o front pode usar uma API fake com `json-server`:
>
> ```bash
> npx json-server --watch db.json --port 3001
> ```
>
> Essa API fake usa a mesma porta `3001` do back end, então **não execute os dois ao mesmo tempo** (ou altere a porta de um deles).

---

## Como executar a aplicação completa

1. **Inicie o back end** (porta `3001`):

   ```bash
   cd back
   npm install
   CORS_ORIGIN=http://localhost:3000 npm start
   ```

2. **Inicie o front end** em outro terminal:

   ```bash
   cd front
   npm install
   npm start
   ```

3. Acesse a aplicação no navegador (normalmente `http://localhost:3000`) e a API em `http://localhost:3001/api`.

> No Windows (PowerShell), defina a variável antes de iniciar: `$env:CORS_ORIGIN="http://localhost:3000"; npm start`.

## Próximos passos

- Trocar `data/db.json` por um banco relacional (SQLite/PostgreSQL) reescrevendo apenas a camada `models`.
- Adicionar autenticação para proteger as rotas de escrita.
- Documentar a API com OpenAPI/Swagger.

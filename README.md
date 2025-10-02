# Backend de Gerenciamento de Leads

Este é o backend para um sistema de gerenciamento de leads, desenvolvido com Node.js, Express e Prisma(para facilitar a configuração de ambiente do projeto). Ele fornece uma API RESTful para criar, listar, atualizar, deletar e exportar leads, com autenticação de usuários baseada em JWT.

## ✨ Funcionalidades
-   **Autenticação de Usuários:** Sistema completo de registro e login com senhas criptografadas (bcrypt) e tokens de acesso (JWT).
-   **CRUD de Leads:** Operações completas de Criação, Leitura, Atualização e Deleção de leads.
-   **Exportação:** Rota para exportar todos os leads cadastrados para um arquivo no formato `.csv`.
-   **Banco de Dados:** Gerenciamento de banco de dados e migrações de forma segura com o ORM Prisma.

## 🔧 Pré-requisitos
Antes de começar, você precisa ter as seguintes ferramentas instaladas na sua máquina:

-   [Node.js](https://nodejs.org/en/) (v18.x ou superior)
-   [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
-   [Git](https://git-scm.com/)
-   [PostgreSQL](https://www.postgresql.org/) (rodando localmente ou em um container Docker)

## 🚀 Como Rodar o Projeto
Siga os passos abaixo para configurar e executar o projeto localmente.

**1. Clone o Repositório**

```bash
    git clone https://github.com/wess-os/desafio-logik-backend
    cd desafio-logik-backend
```

**2. Instale as Dependências**

```bash
    npm install
```

**3. Configure as Variáveis de Ambiente**

Crie uma cópia do arquivo de exemplo .env.example e renomeie para .env.

```bash
    cp .env.example .env
```

Agora, abra o arquivo .env e preencha com suas credenciais do banco de dados e uma chave secreta para o JWT.

```bash
DATABASE_URL="postgresql://postgres:sua_senha_aqui@localhost:5432/leads?schema=public"

# Chave secreta para assinar os tokens JWT. Use uma string longa e aleatória.
JWT_SECRET="teste"

# Porta em que a aplicação vai rodar
PORT=3001
```

**4. Execute as Migrações do Banco de Dados**

Este comando irá ler o seu schema.prisma e criar todas as tabelas (User, Lead) no banco de dados configurado no passo anterior.

```bash
    npx prisma migrate dev
```

**5. Inicie a Aplicação**

Para iniciar o servidor em modo de desenvolvimento (que reinicia automaticamente a cada alteração), execute:

```bash
    npm run dev
```

O servidor estará disponível no endereço http://localhost:3001 (ou na porta que você definiu no arquivo .env).

## 🔑 API Endpoints
A seguir estão todas as rotas disponíveis na API.

- Autenticação (/api/auth)
    - POST /register
        - Descrição: Registra um novo usuário no sistema.
        - Corpo da Requisição (Body):
        ```bash
            {
                "email": "usuario@exemplo.com",
                "password": "senha_forte_123"
            }
        ```

    - POST /login
        - Descrição: Autentica um usuário e retorna um token JWT.
        - Corpo da Requisição (Body):
        ```bash
            {
                "email": "usuario@exemplo.com",
                "password": "senha_forte_123"
            }
        ```


- Leads (/api/leads)
    - Importante: Todas as rotas de leads são protegidas. Você precisa incluir o token JWT no cabeçalho Authorization de cada requisição.
    Authorization: Bearer <seu_token_jwt>
    - GET /
        - Descrição: Lista todos os leads cadastrados.

    - GET /:id
        - Descrição: Busca um lead específico pelo seu ID.

    - POST /
        - Descrição: Cria um novo lead.
        - Corpo da Requisição (Body):
        ```bash
            {
                "nome": "Fulano de Tal",
                "email": "fulano.tal@email.com",
                "telefone": "11987654321",
                "cargo": "Desenvolvedor Backend",
                "dataNascimento": "1990-10-20",
                "mensagem": "Gostaria de saber mais sobre a solução.",
                "utm_source": "google",
                "utm_medium": "cpc"
            }
        ```

    - PUT /:id
        - Descrição: Atualiza os dados de um lead existente.
        - Corpo da Requisição (Body): Campos a serem atualizados.
        ```bash
            {
                "telefone": "11999998888",
                "cargo": "Desenvolvedor Sênior"
            }
        ```

    - DELETE /:id
        - Descrição: Deleta um lead específico.

    - GET /export
        - Descrição: Faz o download de um arquivo leads.csv com todos os leads cadastrados.


## 💻 Tecnologias Utilizadas
-   Backend: Node.js, Express.js
-   Banco de Dados: PostgreSQL
-   ORM: Prisma
-   Autenticação: JWT (jsonwebtoken), Bcrypt (bcryptjs)
-   Desenvolvimento: Nodemon
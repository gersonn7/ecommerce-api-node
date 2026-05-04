# 🚀 Order Management API - Backend

Esta é uma API REST profissional desenvolvida para gerenciar fluxos de pedidos, produtos e usuários. O foco principal deste projeto foi a implementação de uma **arquitetura escalável**, **segurança de dados** e **separação de responsabilidades**.

## 🛠️ Tecnologias Utilizadas

*   **Runtime:** Node.js (ES Modules)
*   **Framework:** Express.js
*   **Banco de Dados:** MongoDB (Driver Nativo)
*   **Autenticação:** Passport.js & JWT
*   **Segurança:** Criptografia PBKDF2 e `timingSafeEqual`
*   **Arquitetura:** Clean Architecture / Layered Architecture

## 🏗️ Estrutura do Projeto

*   `src/auth`: Estratégias de autenticação e proteção de rotas.
*   `src/controllers`: Processamento de requisições e lógica de negócio.
*   `src/dataAccess`: Camada de persistência e consultas ao banco.
*   `src/routes`: Definição dos endpoints da aplicação.
*   `src/helpers`: Padronização de respostas e utilitários.

## ✨ Funcionalidades

- Autenticação com JWT
- Criação e gerenciamento de pedidos
- Cadastro e listagem de produtos
- Proteção de rotas com Passport
- Hash seguro de senhas (PBKDF2)

## 🛣️ Principais Rotas (Endpoints)

### Autenticação & Usuários
*   `POST /auth/login` - Realiza o login e retorna o token JWT.
*   `POST /users` - Cadastro de novos usuários.

### Produtos & Pedidos
*   `GET /products` - Lista todos os produtos disponíveis.
*   `POST /orders` - Cria um novo pedido (Requer autenticação).
*   `GET /orders/:id` - Detalhes de um pedido específico.

## 🚀 Como Executar o Projeto

### Pré-requisitos
*   Node.js v18+ instalado.
*   MongoDB rodando localmente ou uma URI do MongoDB Atlas.

### Instalação
1. **Clone o repositório:**
   ```bash
   git clone https://github.com/gersonn7/ecommerce-api-node.git
   ```
2. **Instale as dependências:**
   ```bash
   npm install
   ```
3. **Configure as variáveis de ambiente:**
   Crie um arquivo .env na raiz do projeto:

   ```bash
   MONGO_URL=sua_url_do_mongodb
   JWT_SECRET=sua_chave_secreta
   PORT=3000
   ```
4. **Inicie o servidor:**
   ```bash
   npm run dev
   ```
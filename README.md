# Agendamentos Plataforma

Plataforma fullstack para agendamento de consultas, construída com:

- **Backend**: NestJS + PostgreSQL
- **Frontend**: Next.js (App Router)
- **Docker** para orquestração dos serviços

## Tecnologias

| Camada   | Tecnologia                      |
|----------|----------------------------------|
| Backend  | NestJS, TypeORM, PostgreSQL     |
| Frontend | React, Next.js, TailwindCSS     |
| Auth     | JWT, bcrypt                     |
| DevOps   | Docker, Docker Compose          |

---

## Instalação com Docker

Este projeto é um laboratório para desenvolvimento local e portfólio, não uma configuração de produção. O Compose inicializa um banco novo automaticamente quando `DATABASE_SYNCHRONIZE=true`.

> **Pré-requisitos**:
> - Docker
> - Docker Compose (`docker compose` ou `docker-compose` no terminal)

```bash
# Clone o projeto
git clone https://github.com/lucasccgomes/agendamentos-plataforma.git
cd agendamentos-plataforma

# Configure as variáveis de ambiente
cp .env.example .env
# Preencha POSTGRES_PASSWORD, DATABASE_URL e JWT_SECRET no arquivo .env.
# Gere valores únicos com: openssl rand -hex 32
# DATABASE_URL deve usar o host postgres e os dados configurados acima.
# Formato: postgresql://USUARIO:SENHA@postgres:5432/BANCO
# Substitua USUARIO, SENHA e BANCO pelos valores do seu .env.
# Inicie a aplicação
docker compose up --build
```

### Acesso

| Serviço   | URL                       |
|-----------|---------------------------|
| Frontend  | http://localhost:3001     |
| Backend   | http://localhost:3000     |
| Postgres  | Rede interna do Docker |

---

## Estrutura

```
agendamentos-plataforma/
│
├── backend/              → API NestJS
│   ├── src/
│   ├── .env              → Variáveis do backend
│   └── Dockerfile
│
├── frontend/             → App Next.js
│   ├── src/
│   ├── public/
│   ├── .env.local        → Variáveis do frontend
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

## Variáveis de ambiente

Use `.env.example` na raiz para Docker e `backend/.env.example` para execução manual. Configure uma senha exclusiva, uma URL de conexão com a senha codificada quando necessário e um segredo JWT aleatório. Não versione arquivos reais de ambiente. Em produção, utilize TLS com certificado confiável quando necessário e migrations revisadas; a sincronização automática é exclusiva de desenvolvimento e exige `DATABASE_SYNCHRONIZE=true`.

---

## Funcionalidades

- Autenticação com JWT
- Cadastro e login de usuários
- Criação de horários por profissionais
- Agendamento de consultas por clientes
- Upload de fotos de perfil
- Painéis distintos: Cliente e Profissional
- Validação e feedbacks visuais

---

## Rodar sem Docker (Manual)

> Recomendado para desenvolvimento local

### Pré-requisitos

- Node.js 22
- PostgreSQL instalado e em execução

### Passo a passo

1. **Clone o projeto:**
```bash
git clone https://github.com/lucasccgomes/agendamentos-plataforma
cd agendamentos-plataforma
```

2. **Configure o banco de dados:**
```bash
sudo -u postgres psql
```
Dentro do terminal do PostgreSQL, crie um usuário dedicado e um banco de desenvolvimento:

```sql
CREATE ROLE agendamentos LOGIN;
\password agendamentos
CREATE DATABASE agendamentos OWNER agendamentos;
\q
```

3. **Backend**
```bash
cd backend
cp .env.example .env   # ou crie manualmente
npm install
npm run start:dev
```

4. **Frontend**
```bash
cd frontend
cp .env.local.example .env.local   # ou crie manualmente
npm install
npm run dev -- --port 3001
```

### Arquivos `.env`

Preencha os arquivos copiados dos modelos. Para execução manual, use `localhost` como host do PostgreSQL e configure `CORS_ORIGINS` com a origem real do frontend (por exemplo, `http://localhost:3000`). Para evitar conflito de portas com a API, execute o frontend com `npm run dev -- --port 3001` e ajuste a origem para `http://localhost:3001`.

---

## Autor

**Lucas Oliveira**  
Desenvolvedor Web & Mobile | React Native · Next.js · NestJS

---

## Licença

MIT License © 2025

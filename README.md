# Bar Stock - MVP

Sistema de precios dinámicos para bebidas tipo "bolsa de valores" con variación en tiempo real basada en ventas.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm
- Docker & Docker Compose

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Start Database (Docker)
```bash
docker-compose up -d
```

### 3. Run Migrations
```bash
cd apps/api
pnpm prisma migrate dev
```

### 4. Start Dev Servers
```bash
# Backend API (port 3001)
cd apps/api && pnpm run dev

# Frontend (port 3000) - TODO Sprint 2
# cd apps/web && pnpm run dev
```

## 📁 Project Structure

```
bar-stock/
├── apps/
│   ├── api/          # NestJS Backend (port 3001)
│   └── web/          # Next.js Frontend (port 3000)
├── packages/         # Shared code
├── docker-compose.yml
└── pnpm-workspace.yaml
```

## ✅ Sprint 1 Complete

### Implemented Features
- ✅ Monorepo with Turborepo
- ✅ Docker Compose (PostgreSQL + Redis)
- ✅ Prisma ORM with full schema
- ✅ Authentication (JWT)
  - `POST /auth/register` - Create bar + owner
  - `POST /auth/login` - Login
  - `GET /auth/me` - Get current user
- ✅ Bars Management
  - `GET /bars/:id` - Get bar details
  - `PATCH /bars/:id/settings` - Update settings
- ✅ Drinks CRUD
  - `GET /drinks` - List all drinks
  - `GET /drinks/:id` - Get drink details
  - `POST /drinks` - Create drink
  - `PATCH /drinks/:id` - Update drink
  - `DELETE /drinks/:id` - Soft delete

### Database Schema
- **Bar** - Bar entity with settings
- **User** - Owner/Staff users
- **Drink** - Drink catalog with pricing params
- **PriceHistory** - Price change tracking
- **Sale** - Sales records
- **MarketEvent** - Manual events (crashes, booms)
- **BarSettings** - Market engine configuration

## 🧪 Testing the API

### 1. Register a Bar
```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "owner@bar.com",
    "password": "password123",
    "barName": "Mi Bar",
    "barSlug": "mi-bar"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "owner@bar.com",
    "password": "password123"
  }'
```
Save the `access_token` from response.

### 3. Create a Drink
```bash
curl -X POST http://localhost:3001/drinks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Cerveza Artesanal",
    "category": "Beer",
    "basePrice": 5000,
    "minPrice": 3000,
    "maxPrice": 8000,
    "volatility": 0.15,
    "elasticity": 0.6
  }'
```

### 4. List Drinks
```bash
curl http://localhost:3001/drinks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🔜 Next Steps (Sprint 2)

- Market Engine worker
- WebSocket real-time updates
- TV Display (Next.js)
- Price calculation algorithm

## 📝 Environment Variables

Copy `.env.example` to `.env` in `apps/api/`:

```env
DATABASE_URL="postgresql://user:password@localhost:5433/barstock"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-secret-key"
CORS_ORIGIN="http://localhost:3000"
PORT=3001
```

## 🐳 Docker Services

- **PostgreSQL**: Port 5433
- **Redis**: Port 6379

Stop services:
```bash
docker-compose down
```

## 🛠️ Development Commands

```bash
# Install dependencies
pnpm install

# Generate Prisma Client
cd apps/api && pnpm prisma generate

# Create migration
cd apps/api && pnpm prisma migrate dev --name migration_name

# Prisma Studio (DB GUI)
cd apps/api && pnpm prisma studio

# Build all apps
pnpm build

# Run linting
pnpm lint
```

## 📚 Tech Stack

| Component | Technology |
|-----------|-----------|
| Backend Framework | NestJS |
| Frontend Framework | Next.js 14 |
| Database | PostgreSQL |
| ORM | Prisma |
| Real-time | Socket.io |
| Cache/Queue | Redis |
| Auth | JWT + bcrypt |
| Monorepo | Turborepo + pnpm |

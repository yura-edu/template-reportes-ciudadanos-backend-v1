# Reportes Ciudadanos — Backend

> API de reportes ciudadanos con categoría y estado.

Template oficial de Yura para el dominio **Reportes Ciudadanos**. API REST en **NestJS +
Prisma + PostgreSQL** con autenticación JWT (email + password). Punto de
partida curado para cursos universitarios LATAM.

**Problema que resuelve:** Los vecinos no tienen canal para reportar incidentes urbanos; esta API los centraliza con geolocalización.

## Setup

Requisitos: Node 24+, pnpm 10+, Docker (para Postgres).

```bash
pnpm install
cp .env.example .env
docker compose up -d            # levanta Postgres en :5432 (POSTGRES_PORT en .env)
pnpm db:deploy                  # aplica migraciones
pnpm db:seed                    # carga datos de ejemplo
pnpm dev                        # API en http://localhost:3000/api
```

Endpoints principales:

- `POST /api/auth/login` — `{ email, password }` → `{ accessToken, user }`.
- `GET  /api/reportes-ciudadanos` — lista del caso de uso del dominio.
- `POST /api/reportes-ciudadanos` — crea un registro.

Usuario seed: `docente@miyura.com` / `yura1234`.

## Architecture

```
src/
├── main.ts                 # bootstrap NestJS (prefijo /api)
├── app.module.ts           # módulo raíz
├── prisma/                 # PrismaService global
├── auth/                   # login JWT (bcrypt + @nestjs/jwt)
└── report/                 # caso de uso end-to-end del dominio
prisma/
├── schema.prisma           # modelos User + Report
├── migrations/             # migración inicial
└── seed.ts                 # 1 usuario + datos de ejemplo
docker-compose.yml          # servicio postgres
```

- **Persistencia:** Prisma sobre PostgreSQL. El esquema vive en
  `prisma/schema.prisma`; las migraciones en `prisma/migrations/`.
- **Auth:** `POST /auth/login` valida con bcrypt y firma un JWT (`@nestjs/jwt`).
- **Dominio:** el módulo `report/` expone el CRUD mínimo del caso de uso.

## Onboarding

Si es tu primer día en este proyecto:

1. Lee este README y levanta el stack local (`docker compose up -d` + migración
   + seed). Verifica que `GET /api/reportes-ciudadanos` responde con los datos de ejemplo.
2. Explora `src/report/`: ahí está el caso de uso del dominio. Amplíalo con
   validación (`class-validator`), paginación y guards JWT según el curso pida.
3. El frontend que consume esta API es el template `reportes-ciudadanos-frontend`.
4. Toda contribución entra por Pull Request; Yura evalúa tus PRs
   automáticamente. No hagas push directo a `main`.

¿Dudas de producto? El catálogo de Yura describe el dominio **Reportes Ciudadanos**.

## ESLint y el índice de deuda de Yura

Este repo trae un `eslint.config.mjs` que carga **solo** `eslint-plugin-sonarjs`.
No es el linter del proyecto —para eso está el script `lint` del `package.json`—
sino la instrumentación que Yura necesita para medir la deuda técnica del código
nuevo de cada PR. Sin esa config, la deuda del grupo viaja vacía.

No hace falta ejecutarlo a mano: lo corre el workflow de calidad en cada PR.

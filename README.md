# Taller 10% - Prisma + Express + Supabase

## Descripción
Proyecto modular que implementa Express, Prisma ORM y Supabase, siguiendo buenas prácticas de arquitectura.

## Estructura
```
src/
 ├── config/
 │   └── prismaClient.js
 ├── controllers/
 │   └── userController.js
 ├── routes/
 │   └── userRoutes.js
 └── index.js
```

## Ejecución
```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm start
```
## Endpoints
- `GET /users` - Lista usuarios
- `POST /users` - Crear usuario (body: `{ "name": "...", "email": "..." }`)
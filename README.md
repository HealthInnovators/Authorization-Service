# Authorization Service (HonoJS + TypeScript)

- Clean Architecture folders under `src/`
- Key endpoints under `/auth/*`
- OpenAPI JSON at `/openapi.json`

## Run

```bash
cp .env.example .env
npm i
npm run dev
```

## Build & Run

```bash
npm run build
node dist/index.js
```

## Endpoints

- POST `/auth/login`
- POST `/auth/signup`
- POST `/auth/otp/initiate`
- POST `/auth/otp/verify`
- POST `/auth/refresh`
- POST `/auth/logout`
- GET `/auth/session`
- GET `/auth/roles`

OpenAPI at `/openapi.json`.

# Senior developer interview practice

An Nx workspace for practicing TypeScript across web views, APIs, and small Node.js exercises.

## Run locally

```sh
nvm install
npm ci
npm run dev
```

| Project       | Stack                         | Local URL                 |
| ------------- | ----------------------------- | ------------------------- |
| `next-web`    | Next.js App Router            | http://localhost:3000     |
| `angular-web` | Angular standalone components | http://localhost:4200     |
| `api`         | NestJS on Node.js             | http://localhost:3001/api |

Use `npx nx serve <project>` to start one app. Run `npm run build`, `npm run lint`, and `npm test` to check all three.

## Where to practice

- Add a Next.js view under `apps/next-web/src/app`.
- Register Angular views in `apps/angular-web/src/app/app.routes.ts`.
- Add NestJS endpoints and services under `apps/api/src/app`.
- For a standalone exercise, create a file such as `scripts/practice.ts` and run `node scripts/practice.ts`.

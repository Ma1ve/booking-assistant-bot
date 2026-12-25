This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Блокировка дней

Блокировки хранятся в отдельной таблице `BlockedDay`. Они сохраняют существующие
записи клиентов и запрещают добавление и редактирование записей до разблокировки.
Календарные даты блокировок определяются по `Europe/Moscow`.

Перед запуском новой версии в продакшене примените миграции к целевой базе:

```bash
NODE_ENV=production npx prisma migrate deploy
```

Команда использует `DATABASE_URL` из окружения или `.env`. Локальный режим
(`NODE_ENV=development`) использует `DATABASE_URL_LOCAL`.
Сборка автоматически генерирует актуальный Prisma-клиент.

В текущей локальной базе таблицы уже существовали без истории миграций Prisma.
Для неё новая таблица была добавлена отдельно, без сброса данных:

```bash
NODE_ENV=development npx prisma db execute --file prisma/migrations/20261225000000_add_blocked_days/migration.sql
```

Эту команду выполняют один раз: повторный запуск сообщит, что таблица уже существует.
Проверки календарных дат: `npm test`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

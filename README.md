# 08-zustand

Остання версія NoteHub на Next.js. Що додалось після 07:

- метадані та Open Graph для сторінок
- шрифт Roboto через `next/font/google`
- нотатка створюється на окремій сторінці `/notes/action/create`
- чернетка зберігається в Zustand (localStorage), тому не зникає після перезавантаження

Використав Next.js, TypeScript, TanStack Query, Zustand, axios, Yup, React Paginate, use-debounce

## Запуск

1. `npm install`
2. створити файл `.env`:
   ```
   NEXT_PUBLIC_NOTEHUB_TOKEN=токен
   NEXT_PUBLIC_SITE_URL=https://адреса-сайту.vercel.app
   ```
3. `npm run dev`

# Atelier — Plivo Chat Widget Site

A Next.js 14 (App Router) landing page with the Plivo Agent Chat widget embedded. The widget floats in the bottom-right and works on every page automatically.

## Stack
- **Framework**: Next.js 14 (App Router)
- **Chat widget**: Plivo Agent Chat (loaded client-side)
- **Styling**: Inline editorial styles (Fraunces + Inter Tight)

## Deploy in 60 seconds (Vercel)

No environment variables needed — the widget config is in `app/PlivoChat.jsx`.

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Click **Deploy**. You'll get a public URL like `your-site.vercel.app`.

Or via CLI:
```bash
npm i -g vercel
cd plivo-chat-site
vercel --prod
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The widget should appear bottom-right within a second.

## How the widget is integrated

The Plivo snippet is wrapped in a client-side React component (`app/PlivoChat.jsx`) that:

1. Sets `window.__C_CHAT_CONFIG` with your app credentials.
2. Injects the widget `<script>` into the page.
3. Calls `_moduleAC.init(origin)` once the script loads.
4. Guards against double-injection in React StrictMode / dev hot-reload.

The component is mounted in `app/layout.jsx`, so the widget is present on every route.

## Updating the widget config

Edit `app/PlivoChat.jsx` if your `appId`, `appKey`, or `region` change. Currently set to:

```
appId:  ec44eb38-ff3b-4469-8125-82b9e8c8b93b
region: ap-south-1
```

The `appKey` here is a frontend widget key, meant to be public — it's fine that it lives in client-side code. Don't paste any *server-side* Plivo API keys into this file.

## Project structure

```
app/
  layout.jsx       # mounts <PlivoChat /> on every page
  page.jsx         # landing page content
  PlivoChat.jsx    # client component that loads the widget
  globals.css      # fonts + Tailwind base
package.json
next.config.js
```

## Customizing the landing page

Everything visible is in `app/page.jsx` — headings, copy, nav links, footer. The widget is independent of the page content, so you can replace `page.jsx` entirely without touching the chat.

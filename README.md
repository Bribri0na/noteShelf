# NoteShelf 📚

A small place to share study notes, ask questions and learn together.

Live site: **https://noteshelf-brown.vercel.app**

I built this for the Full-Stack Development assignment (Web servers and databases). It started as "a Reddit clone" from the lectures, and slowly turned into a Threads-style feed for study notes.

## What you can do

- **Read notes** – anyone can browse the feed and open a note, no account needed
- **Sign up, log in, log out** – powered by Supabase Auth
- **Write a note** – add a title, some text and an image if you want
- **Edit or delete your own notes** – only you see the ⋯ menu on your notes
- **Change the image** when editing a note
- **Search** notes by title (type at least 4 letters)
- **Comment** on any note when you're logged in
- **Delete comments** – your own, or any comment on your own note

If you're not logged in and try to open `/create` or `/some-note/edit`, you'll be sent to the login page.

## Built with

- **Next.js 16** (App Router, Server Actions, Proxy)
- **TypeScript**
- **Supabase** – Postgres database, Auth and Storage (for images)
- **TanStack Query** – fetching and keeping the feed and comments up to date
- **Zod + React Hook Form** – form validation with friendly error messages
- **Tailwind CSS + daisyUI** – styling (the theme can be swapped in one line in `globals.css`)
- **Sonner** – the little toast pop-ups
- Deployed on **Vercel**

## The database

Three tables, all connected:

```
users      id (from Supabase Auth), username
posts      id, title, slug, content, image, author → users.id
comments   id, content, author → users.id, post_id → posts.id
```

- One user can write many posts and many comments
- One post can have many comments
- If a post is deleted, its comments go with it (`on delete cascade`)

Every table has **Row Level Security** turned on. In short:

- Everyone can read posts, comments and usernames
- You can only create, edit and delete things as yourself
- A post's author can also delete comments under their post

Images live in a public Storage bucket called `images`. Each user uploads into their own folder.

## Responsive and modern CSS

- **Phone:** a ☰ side menu instead of the top buttons
- **Desktop:** top bar with a "Hi, name ▾" dropdown for logging out
- One centered column for the feed, like Threads, so it's easy to read
- Some CSS I used: CSS variables from the daisyUI theme, `color-mix()`, `aspect-ratio`, `100dvh`, `field-sizing: content` (the text box grows while you type), sticky header with `backdrop-filter`

## Run it locally

1. Clone the repo and install:

   ```bash
   npm install
   ```

2. Make a `.env.local` file in the project root:

   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

3. Start it:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Things that tripped me up

Writing these down so future me remembers:

- **"Invalid API key"** – I pasted the URL where the key should go 😅
- **"permission denied for table"** – new Supabase projects don't expose tables to the API by default. You have to turn it on under Integrations → Data API
- **Empty data, but no error** – that's RLS. The table needs a policy before anyone can read it
- **Vercel "Internal Server Error"** – the environment variables were missing on Vercel. Variables starting with `NEXT_PUBLIC_` must be saved as **Config**, not Secret, and you need to redeploy after adding them
- **Server action errors disappear in production** – Next.js hides thrown errors on the live site, so my actions return `{ error: "..." }` instead of throwing
- **Images over 4.5 MB fail on Vercel** – so uploads are limited to 4 MB
- **No styles at all** – Tailwind wasn't actually installed, so daisyUI's `@plugin` didn't work. Needed `postcss.config.mjs`

## What's next

Ideas I didn't get to yet:

- Nested replies to comments
- More than one image per note
- Categories with their own pages
- Profile pictures instead of letter avatars

# GameBlog

GameBlog is a gaming community blog for reading and sharing reviews, guides, and stories. It has a React and Tailwind CSS frontend, an Express API, and a Supabase Postgres database.

## Features

- Browse, search, and filter gaming posts
- Register and sign in with bcrypt password hashing
- Create, edit, and delete your posts
- Comment on, like, and save stories
- View profiles and saved posts
- Responsive desktop and mobile navigation
- Dark and light themes

## Stack

- React, Vite, Tailwind CSS, Material UI icons
- Node.js and Express
- Supabase Postgres through the `pg` driver
- PostgreSQL-backed Express sessions
- Netlify Functions for the API

## Project layout

```text
app.js                       Express API app factory
controllers/                 Request handlers and database queries
database/db.js               Supabase Postgres connection and query adapter
middleware/                  Authentication middleware
netlify/functions/api.js     Serverless Express entry point
public/index.html            Vite HTML entry
public/src/                  React app, components, pages, styles
routes/                      Express API routes
scripts/setup-supabase.js    Creates the Supabase schema
supabase/schema.sql          App tables and indexes
netlify.toml                 Netlify build, function, and routing config
vite.config.js               Vite and Tailwind configuration
server.js                    Local Express server
```

The previous SQLite data has been copied to Supabase. The local SQLite database and its one-off migration script are no longer part of this project.

## Local setup

Install dependencies:

```sh
npm install
```

Create a local environment file and fill in the values:

```sh
cp .env.example .env
```

Set:

- `DATABASE_URL` to the Supabase **Transaction pooler** connection string from the project’s **Connect** panel.
- `SESSION_SECRET` to a long random value of at least 32 characters.

Keep `.env` private. Don’t put database credentials in frontend variables such as `VITE_*` or commit the file.

Create or update the database tables when needed:

```sh
npm run db:supabase:setup
```

Start the local frontend and API:

```sh
npm run dev
```

Open `http://localhost:5173`. Local development uses the configured Supabase database, so changes made while testing are saved there.

To build the frontend:

```sh
npm run build
```

To build and serve the frontend through the local Express server:

```sh
npm start
```

## Netlify deployment

The repository includes `netlify.toml` with these settings:

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- `/api/*` routes: forwarded to the Express function
- Other routes: served by the React single-page app

To deploy:

1. Push the project to your Git provider and import the repository in Netlify.
2. Add `DATABASE_URL` and `SESSION_SECRET` in **Site configuration → Environment variables**. Set them for production and deploy previews as needed.
3. Deploy the site and verify sign-in, post creation, comments, likes, saves, and profile pages.

The API uses the Postgres connection string on the server only. The `user_sessions` table is created automatically by the session store when the API first runs.

## API routes

- `/api/auth` — sign up, sign in, sign out, and check authentication
- `/api/posts` — list, read, create, edit, and delete posts
- `/api/comments` — create and list comments
- `/api/likes` — toggle likes and read like state
- `/api/saved-posts` — toggle and list saved posts
- `/api/profile` — current profile and profile statistics

## License

MIT

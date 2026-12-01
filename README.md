# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.7.0 create --template minimal --types ts --install npm .
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

hello

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Project structure

- `src/routes` contains the SvelteKit entry points. `/` runs the boot sequence,
  `/login` opens sign-in directly, and `/desktop` loads the desktop after
  authentication. `/terminal` redirects to `/desktop` and preserves query
  parameters. HTTP endpoints live under `src/routes/api`.
- `src/lib/applications` groups UI by feature, including sign-in, the desktop,
  planet scanning, archives, evidence, communications, and ethics.
- `src/lib/design-system` contains shared CSS tokens and UI primitives.
  `src/lib/animation` contains boot, sign-in, and mascot motion.
- `src/lib/assets` holds icons, backgrounds, brand artwork, textures, and
  Mr. Planet artwork and animation frames. Components import these assets.
  Public boot audio lives in `static/audio/boot`. Use `static/fonts` and
  `static/models` for URL-addressable fonts and models.
- `src/lib/server` contains server-only code, including authentication and the
  MongoDB connection in `database`. The `ai`, `world-generation`, and
  terminal application directories are ready for future implementation.

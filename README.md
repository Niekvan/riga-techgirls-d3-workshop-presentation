# Slidev presentation

This folder hosts a [Slidev](https://sli.dev/) deck for the Riga TechGirls D3 workshop.

## Run locally

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

Slides live in `slides.md`. Update them to match your session.

## Deploy

Push to `main` (or trigger the workflow manually) to publish the rendered deck via GitHub Pages. The workflow defined in `.github/workflows/presentation-pages.yml` installs dependencies, runs `pnpm build -- --base "/<repo>/"`, and deploys the `dist/` output using `actions/deploy-pages`. Make sure Pages is enabled in the repository settings with the **GitHub Actions** source.

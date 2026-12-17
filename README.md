# Gabriel Gómez — Portfolio

Personal portfolio built with **Astro**, **Tailwind CSS**, and **TypeScript**, showcasing experience, featured production projects, technical stack, and AI-assisted engineering workflow.

## Highlights

- **Single source of truth**: All profile details, experience, projects, stack, and education live in `src/data/portfolio.ts`.
- **Scroll-linked header avatar**: GPU-composited avatar transition (`translate3d` + `scale`) that docks into the floating navigation pill on scroll, with `prefers-reduced-motion` support.
- **Static & lightweight**: Zero runtime framework overhead, optimized WebP avatar (`public/avatar.webp`), and strict Astro + TypeScript checks.

## Tech Stack

- [Astro 4](https://astro.build/)
- [Tailwind CSS 3](https://tailwindcss.com/) (`@astrojs/tailwind`)
- [TypeScript](https://www.typescriptlang.org/) (`astro/tsconfigs/strict`)
- [Onest Variable](https://fontsource.org/fonts/onest) (`@fontsource-variable/onest`)
- [pnpm](https://pnpm.io/)

## Project Structure

```text
/
├── public/
│   ├── avatar.webp
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.astro
│   │   ├── Badge.astro
│   │   ├── Experience.astro
│   │   ├── ExperienceItem.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Projects.astro
│   │   ├── SectionContainer.astro
│   │   ├── SocialPill.astro
│   │   └── TechStack.astro
│   ├── data/
│   │   └── portfolio.ts
│   ├── icons/
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── package.json
├── pnpm-workspace.yaml
└── tailwind.config.mjs
```

## Local Development

```sh
pnpm install
pnpm dev
```

| Command        | Action                                                |
| :------------- | :---------------------------------------------------- |
| `pnpm install` | Install dependencies                                  |
| `pnpm dev`     | Start local dev server at `http://localhost:4321`     |
| `pnpm build`   | Run `astro check` and build static output to `dist/`  |
| `pnpm preview` | Preview the production build locally                  |

## Updating Content

Edit `src/data/portfolio.ts` to update profile info, work experience, projects, skills, or education. To replace the avatar, drop an optimized image into `public/` and update `PROFILE.avatar`.

## Contact

- LinkedIn: [linkedin.com/in/gabrielgomezp](https://www.linkedin.com/in/gabrielgomezp)
- GitHub: [github.com/ggabrielgp](https://github.com/ggabrielgp)
- Email: `gaabriel.gomezp@gmail.com`

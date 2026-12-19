# michael.cafe

Personal site. Next.js (static export) + Tailwind CSS, deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Content

Projects are markdown files in `content/projects/`. Frontmatter controls the list entry
(`title`, `summary`, `meta`, `group`, `order`, `stack`, `links`); the body is the page.
Images go in `public/projects/<name>/`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. `public/CNAME` sets the custom domain.

# rajc.work

The source for [rajc.work](https://rajc.work/), the website of Raj Champaneriya, a Forward Deployed Engineer. It holds case studies, builds and articles about taking enterprise systems to production.

The site is built with Hugo and a customised copy of the Frontier theme. GitHub Actions builds it and publishes it to GitHub Pages.

## Run it locally

You need Hugo extended 0.154.5 and Dart Sass.

```bash
brew install hugo
cd hugo-site
hugo server -D -p 50944    # dev server at http://localhost:50944
hugo --gc --minify         # production build into hugo-site/public
```

## Test it

The tests are Playwright specs written as Given/When/Then scenarios. Each spec runs at desktop width and at 375px. Start the dev server first, because the tests run against port 50944.

```bash
cd hugo-site
npm install
npx playwright test            # every spec
npx playwright test spacing    # spacing only
```

The spacing spec measures the gap between sibling elements on the home, work and about pages. It compares the result with an approved baseline in `tests/spacing.spec.js-snapshots/`. A failed run means the spacing changed. Update a baseline only after you have reviewed the diff.

## Where things live

| Path | Contents |
|---|---|
| `hugo-site/content/blog/YYYY/MM/slug.md` | Articles |
| `hugo-site/content/projects/` | Projects. Use `slug.md` for one page, or `slug/_index.md` for a project with its own pages. |
| `hugo-site/hugo.toml` | Site settings, social links and the copy for the CARE story on the home page |
| `hugo-site/layouts/` | Templates that override the theme |
| `hugo-site/themes/frontier/` | The theme, kept in this repository and edited here |
| `hugo-site/assets/css/extended/` | Site CSS, one file per component or page |
| `hugo-site/tests/` | Playwright specs |
| `docs/ux-audit/` | The UX audit, its findings and the roadmap they produced |
| `CLAUDE.md` | Rules for writing content and changing code, for people and coding agents |

Articles and projects keep their own URLs. The `/work/` page lists them together and filters them by kind: case studies, builds, points of view, deep dives and industry notes. `/blog/` and `/projects/` redirect to it. `CLAUDE.md` explains how a page's category decides its kind.

## Deploy

A push to `experiment/mobile-native` runs `.github/workflows/hugo.yml`. The workflow builds the site with Hugo and deploys it to GitHub Pages.

## License

The content is © Raj Champaneriya. The opinions are my own and do not represent IBM or its clients.

# Nikolai Tennant’s portfolio

[nikolaitennant.com](https://nikolaitennant.com/) is my personal site. It brings together my work as an AI engineer at AlphaX, my earlier work in retail data science, and my research into ageing at Brown University.

Pip, the paper bird you can talk to, uses the section you’re reading to answer questions. Try asking for the TimeFlies model diagram on the [research page](https://nikolaitennant.com/research/), or asking what milling capacity means inside the [mine explorer](https://nikolaitennant.com/#asset-globe).

## Inside the repository

- [Pip’s interface](src/components/pip/) connects to [the chat Worker](worker/src/) through [usePipAI](src/hooks/usePipAI.ts). [Pip’s notes](src/data/pipNotes.ts) supply the facts and source links for answers.
- [The globe](src/components/FootprintGlobe.tsx) connects power-plant data to maps and three interactive mine views.
- [The research and project material](src/data/) supplies the pages, reports and references that Pip can use.
- [Living Landscapes](src/app/projects/living-landscapes/) shares its [public release record](src/data/landscapesRelease.json) with [Pip](src/data/landscapeFacts.ts). The [release repository](https://github.com/nikolaitennant/living-landscapes-releases) hosts the Mac download. The signed [update feed](public/updates/living-landscapes/appcast.xml) must be published byte for byte.

## Run locally

The site uses Next.js and TypeScript. With Node.js 24 installed, run the following from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm test` for the automated checks, `npm run typecheck` for TypeScript, and `npm run build` to create the static site in `out/`. GitHub Pages serves the site on the custom domain.

Pip uses the public chat Worker by default. To use another Worker during local development, set `NEXT_PUBLIC_PIP_PROXY_URL` to its base URL in `.env.local` before running `npm run dev`. The client appends `/api/chat`.

With Playwright installed, run `node scripts/check-pip.cjs` after building to check Pip’s flights, chat controls and guide in Chromium and WebKit.

With Playwright and its browsers installed, run `node scripts/check-landscapes.cjs` after building to check the [weekly gallery](https://nikolaitennant.com/projects/living-landscapes/#motion). The check covers the Projects slider, keyboard controls, video loading, direct links without JavaScript and the privacy page in Chromium and WebKit.

## CV downloads

The main download is the one-page AI engineering CV at `/resume.pdf`. The [CV page](src/app/cv/page.tsx) also offers `/research-engineer.pdf` and `/academic-cv.pdf`, each two pages. The longer web CV lives in [src/data/cv.ts](src/data/cv.ts).

Run `npm run cv` with Node 24+, Chrome and Poppler installed to regenerate all three PDFs. Set `CHROME_PATH` if Chrome is in a nonstandard location. The [print script](scripts/cv/build.mjs) uses the portfolio data and [print template](scripts/cv/resume.html). It checks the page counts, section headings and visible addresses with Poppler’s `pdftotext` before replacing the files in `public/`. Review the pages and extracted text after changing the copy or fonts.

# Amanda Amachree — Product Profile

A responsive, accessible static portfolio built with semantic HTML, CSS and dependency-free JavaScript. It is configured for Render Static Site hosting.

## Why there is no `server.ts`

This project is a static website: the browser downloads HTML, CSS, JavaScript and the CV PDF. Render serves these files from its global CDN. There is no server process, listening port, API, database or request-time backend logic, so a `server.ts` file would add an unnecessary Node server and would change the hosting model. A TypeScript server is only needed if the project later gains backend features such as authenticated APIs, server-side form processing, database access or private business logic.

## Project structure

```text
.
├── index.html
├── 404.html
├── styles.css
├── script.js
├── favicon.svg
├── robots.txt
├── render.yaml
├── package.json
├── package-lock.json
├── .gitignore
├── scripts/
│   └── validate.mjs
├── tests/
│   └── site.test.mjs
└── assets/
    └── Amanda_Amachree_Product_Manager_CV.pdf
```

## Requirements

- Node.js 20 or newer for local checks/build validation.
- No third-party npm dependencies.
- No server process or environment variables required.

## Run and verify locally

```bash
npm ci
npm run check
npm test
npm run build
```

To preview the site locally, run from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Render with the Blueprint

1. Extract the ZIP archive.
2. Create a GitHub repository. Upload the **contents** of this folder to the repository root, including `render.yaml`, `package.json`, `package-lock.json`, `assets/`, `scripts/` and `tests/`. Do not upload only the enclosing folder as a nested directory.
3. Push the files to the repository's default branch.
4. In Render, select **New → Blueprint**, connect the GitHub repository and review the detected static site.
5. Deploy the Blueprint. Render runs `npm run build` as a validation/test step and publishes the repository root.
6. After deployment, Render supplies the public `onrender.com` address.

You can also create a Static Site manually using `npm run build` as the build command and `.` as the publish directory.

## Quality checks

The build check verifies required files, navigation targets, expected local assets, JavaScript syntax, CSS brace balance and key Render Blueprint settings. The Node test suite checks core sections, CV asset presence, accessible navigation state and static hosting configuration.

## Before publishing

Review the accuracy of all dates, project descriptions, contact information and the attached CV. No deployment has been performed by this package-generation step; deployment happens after you connect the GitHub repository to Render.


## Profile photo and CV
The supplied portrait is stored at `assets/amanda-profile.webp` and displayed in the homepage hero section. The downloadable CV at `assets/Amanda_Amachree_Product_Manager_CV.pdf` includes the same portrait.

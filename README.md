# Abdalaleem Elsayed — Portfolio

A personal portfolio built with **React + Vite + TailwindCSS**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview   # test the production build locally
```

The build output goes to `dist/`.

## Deploy

Any static host works (the app is 100% client-side, no backend needed):

- **Vercel**: `vercel` (framework preset: Vite) or connect the GitHub repo.
- **Netlify**: drag-and-drop the `dist/` folder, or connect the repo
  (build command: `npm run build`, publish dir: `dist`).
- **GitHub Pages**: build, then push `dist/` to a `gh-pages` branch (or use
  the `gh-pages` npm package).

## Editing content

All the text (name, bio, skills, projects, experience, contact info) lives in
one place: **`src/data.js`**. Change it there and every section updates
automatically — no need to touch the components.

Project screenshots and the profile photo live in **`public/assets/`**.
Swap a file and update its path in `src/data.js` to change it.

## Structure

```
src/
  data.js              ← all portfolio content
  App.jsx              ← page layout
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    ProjectCard.jsx
    ApiMock.jsx        ← swagger-style visual for the API-only project
    Experience.jsx
    Contact.jsx
    Footer.jsx
    GridBackdrop.jsx   ← animated hero background
    Icons.jsx
```

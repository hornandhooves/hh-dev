# Horn & Hooves website

    npm install
    npm run dev       # local preview while editing
    npm run build     # production files in dist/
    npm run preview   # check the production build

- Text, services, projects, founders, email and site URL: `src/content.js`
- Page titles and descriptions: `src/App.jsx`
- Colors and layout: `src/styles.css`

## Before launch
- Confirm `company.email` and set `company.url`.
- Add Carlos's bio (`founders` in `src/content.js`).
- Deploy `dist/` to a static host (build command `npm run build`).

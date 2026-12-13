# The Receipt, part two

The root `index.html` is a standalone page. The React portfolio has a separate
entry point in `src/index.html`, with static files in `public/`.

Use Node.js 22.x (22.13+) or 24 and later. Run `npm ci` to install locked dependencies, then
`npm start` to develop the React site. Run `npm test` for lint and a production
build, then `npm run preview` to check that build locally. Deploy `build/` for
the React portfolio. Keep secrets out of client code and Vite variables.

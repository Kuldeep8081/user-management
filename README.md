# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Project README — usage & structure

This project is a small User Management app built with React, TypeScript and Vite.

### Requirements
- Node.js 18+ (recommended)
- npm or yarn

### Install
Windows (PowerShell / CMD):
```bash
npm install
```

### Run (development)
```bash
npm run dev
```

### Build
```bash
npm run build
npm run preview
```

### Common scripts
- npm run dev — start dev server (Vite)
- npm run build — production build
- npm run preview — preview the production build locally
- npm run lint — run ESLint (if configured)
- npm run test — run tests (if configured)

### Project structure (relevant)
- src/
  - api.ts — fetch/delete user helpers used by pages
  - pages/
    - Home.tsx — users list, delete, links to create/edit/view
    - Create/Edit/User pages — CRUD views (if present)
  - types.ts — shared TypeScript types (User, etc.)
  - App.tsx, main.tsx — router + bootstrapping

### API
The app uses the local api wrapper at src/api.ts. Check that file to see whether it calls a real backend or simulates responses. Update base URL or adapter there for your backend.

### Notes
- This README is minimal. Add CI, testing, environment, and deployment instructions as you expand the app.
- Keep src/types.ts and src/api.ts in sync with any backend contract changes.

### Contributing
- Create feature branches, open PRs, run lint/tests before merging.

### License
Add your license file (LICENSE) and mention it here.

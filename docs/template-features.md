# Template Features

See [package.json](../package.json) for the pinned Next.js version. The project includes:

1. App Router with the `src/app` folder.
2. Basic project file structure. See [getting-started.md](./getting-started.md).
3. A MongoDB connector in `src/database/db.ts` that uses `MONGO_URI`, plus an example User schema.
4. Example frontend route and API route.
5. ESLint with Next.js and TypeScript rules using `eslint.config.mjs`.
6. Prettier formatting with a 120-character preferred line width.
7. Import aliasing using `@/*` for files inside `src`.
8. Template documentation to customize for your project.
9. Two branches, `develop` and `main`, if you select **Include all branches** when creating your repository.
10. Issue and pull request templates in the `.github` folder.
11. Pre-commit linting and formatting with Husky and lint-staged.
12. Continuous integration with GitHub Actions testing Node.js 22 and 24 using `npm ci`, including linting, production builds, and dependency audits for high and critical vulnerabilities.

Repository security settings, branch rules, and project secrets must be configured separately for each new project.

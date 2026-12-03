# Contributing

Here are all of the steps you should follow whenever contributing to this repo!

## Making Changes

1. Before you start making changes, run `git switch develop` and `git pull --ff-only`. Use Node.js 24 or Node.js 22.22.1 or later in the 22.x series. Run `npm ci` after cloning or when the lockfile changes.
2. Create a feature branch from `develop` with `git switch -c <name-of-branch>`.
3. Make changes to the code
4. `npm run lint` to ensure code standards. (running `npm run lint:fix` will fix most of the styling errors)

## Committing Changes

Use the command line, VS Code, or GitHub Desktop. Start from your feature branch after completing the changes for your task.

1. View diffs of each file you changed using the VSCode Github extension (3rd icon on far left bar of VSCode) or GitHub Desktop
2. `git add .` (to stage all files) or `git add <file-name>` (to stage specific file)
3. `git commit -m "<type>[optional scope]: <description>"` or
   `git commit -m "<type>[optional scope]: <description>" -m "[optional body]"` or
   `git commit` to get a message prompt
4. `git push -u origin <name-of-branch>`

## Making Pull Requests

1. Open a pull request from your feature branch into `develop`.
2. Fill out the PR template.
3. (If applicable, provide a screenshot of your work in the comment area)
4. Link your PR to the corresponding **Issue**
5. Request a review from Jaydon or a repository admin. If Jaydon opened the PR, request another admin.
6. Merge after you receive one approval and both GitHub Actions checks pass (`build (22.x)` and `build (24.x)`). New commits that change the PR dismiss the previous approval.

## Releasing to Main

When the changes on `develop` are ready to release, open a pull request from `develop` into `main`. The same approval and CI checks apply.

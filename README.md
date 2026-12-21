# Lucky Horseshoe

A [Lucky](https://luckyframework.org/) app template that runs `lucky init` for you,
so every new app starts on the current Lucky and Crystal.

See the [example branch](https://github.com/grepsedawk/horseshoe/tree/example) for a generated app.

## Use it

1. Click "Use this template" on GitHub.
2. The first push runs `lucky init` in Actions. The README shows progress and is replaced when it finishes.
3. Clone your repo and run `crystal script/setup.cr && lucky dev` (needs Crystal, Bun, and Docker).

## What you get

- [Bun](https://bun.sh) for packages and assets, through Lucky's built-in Bun pipeline
- [Tailwind CSS 4](https://tailwindcss.com/), [Turbo](https://turbo.hotwired.dev/), and [Stimulus](https://stimulus.hotwired.dev/)
- Postgres in Docker Compose, started by `script/setup.cr`
- [ameba](https://github.com/crystal-ameba/ameba) for linting
- GitHub Actions CI: format check, ameba, and specs on Crystal latest and nightly
- Dependabot for GitHub Actions and Bun, with minor and patch updates merged after CI passes

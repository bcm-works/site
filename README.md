# Site

This repository contains my website at [bcm.works](https://bcm.works/), related assets, tooling and documentation.

Note that I use this repository to learn new skills and to demonstrate my knowledge, and that it is over-engineered compared to the technical requirements of a similar real-world project.

## Structure

- [.github](.github/) - GitHub config, templates and workflows.
- [.opencode](.opencode/) - AI config for [OpenCode](https://opencode.ai/).
- [.vscode](.vscode/) - Customised [VS Code](https://code.visualstudio.com/) project configuration.
- [app/tools](app/tools/) - Node build scripts and command-line utilities.
- [app](app/) - Frontend templates, components, styles, and build configuration.
- [app/styles/theme.css](app/styles/theme.css) - Frontend design colour scheme and theme setup.
- [app/manifest.json](app/manifest.json) - Frontend Progressive Web App configuration.
- [content](content/) - Website page content in [Markdown](https://daringfireball.net/projects/markdown/syntax) files.
- [docs](docs/) - Documentation and contextual information.
- [docs/adrs](docs/adrs/) - Architecture decision records in [Markdown](https://daringfireball.net/projects/markdown/syntax) files.
- [docs/AI-USE.md](docs/AI-USE.md) - Policy for use of AI Code Generation tools.
- [docs/DESIGN.md](docs/DESIGN.md) - Frontend website design and CSS theming rules.
- [docs/INFRA.md](docs/INFRA.md) - Cloudflare infrastructure setup and deployment.
- [.editorconfig](.editorconfig) - Sets code style rules for supported editors via [EditorConfig](https://editorconfig.org).
- [.nvmrc](.nvmrc) - Defines the required Node version for [NVM](https://github.com/nvm-sh/nvm).
- [package.json](package.json) - Project dependencies and scripts.
- [tsconfig.json](tsconfig.json) - [TypeScript](https://www.typescriptlang.org/) configuration.
- [wrangler.json](wrangler.json) - [Cloudflare CLI](https://developers.cloudflare.com/workers/wrangler/) configuration.

## Tech Stack

- [Cloudflare Workers](https://developers.cloudflare.com/workers/) - Infrastructure host.
- [Cloudflare Web Analytics](https://www.cloudflare.com/en-au/web-analytics/) - Website visitor statistics.
- [GitHub Actions](https://github.com/features/actions) - Deployment workflow.
- [Node](https://nodejs.org/) and [TypeScript](https://www.typescriptlang.org/) - Build tooling, frontend, and unit tests.
- [Lume](https://lume.land/) - Builds the frontend and content into static HTML files.
- [Vue](https://vuejs.org/) - Interactive frontend components.
- [Fonts by Mass-Driver](https://mass-driver.com/) - I have purchased licenses for use here.
- [Icons by Font Awesome](https://fontawesome.com/) - Used for icons on various pages and layouts.
- [Emblem](https://flathub.org/apps/details/org.gnome.design.Emblem) - Used to create the site logo and favicon images.

## Required Tools

- [NVM](https://github.com/nvm-sh/nvm) - Node Version Manager.

## Optional Tools

- [GitHub CLI](https://cli.github.com/) - Consider installing via my [GitHub setup script](https://github.com/bcm-works/dotfiles/blob/main/dev/git/github.sh).
- AI tools - Consider installing via my [Dotfiles AI directory](https://github.com/bcm-works/dotfiles/tree/main/ai).

## Commands

First install [NVM](https://github.com/nvm-sh/nvm).

Then change to the required Node and NPM versions:

```bash
nvm install-latest-npm
nvm install
nvm use
```

Run the initial setup script:

```bash
npm run setup
```

Then the other scripts are ready to use.

To list all of the available scripts:

```bash
npm run
```

## Infrastructure and Deployment

Refer to [docs/INFRA.md](docs/INFRA.md)

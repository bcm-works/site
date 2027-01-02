# AI Agent Instructions

## Rules

- This repository contains a static website, backend API and a CLI tool.
- For the repository structure and tech stack, read [/README.md](README.md).
- If `sudo` is needed, do not invoke it, print the command and explain why instead.
- Prefer simple, direct solutions over additional abstractions or speculative flexibility.
- Keep changes focused on the requested outcome; avoid unrelated cleanup.
- Follow existing project patterns and reuse established sources of truth.
- State consequential assumptions and tradeoffs clearly. Ask one focused question when ambiguity would materially change the result.
- Validate changes using the checks closest to real usage, and report what was verified.
- Communicate the outcome first, followed by concise supporting detail.

### TypeScript files - `*.ts` and `*.tsx`

- Check TypeScript changes using `pnpm run check`, which includes type checking and formatting validation.
- Use Node built-ins where practical and add third-party dependencies to `package.json`.

## Helper commands

- Install Node dependencies: pnpm run install-ci
- Update Node dependencies: pnpm run deps
- Build site: pnpm run build
- Start site: pnpm run start
- Check TypeScript files: pnpm run check
- Format code: pnpm run format
- Run tests: pnpm run test
- Build Docker image: pnpm run docker-build
- Start Docker container: pnpm run docker-start
- Stop Docker container: pnpm run docker-stop

## Technical Reference

Fetch information from the following websites to clarify suggested changes:

- Lume documentation: https://lume.land/docs/
- Node documentation: https://nodejs.org/docs/latest/api/
- Node packages (NPM): https://www.npmjs.com/
- PNPM CLI documentation: https://pnpm.io/pnpm-cli
- Vue documentation: https://vuejs.org/api/
- GitHub public code: https://raw.githubusercontent.com/
- GitHub documentation: https://docs.github.com/

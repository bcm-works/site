#!/usr/bin/env bash

# Attempt to load NVM
NVM_DIR="${HOME}/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  \. "$NVM_DIR/nvm.sh"
elif command -v brew >/dev/null 2>&1 && [ -s "$(brew --prefix nvm)/nvm.sh" ]; then
  \. "$(brew --prefix nvm)/nvm.sh"
fi

# Exit early if NVM isn't found
if ! command -v nvm >/dev/null 2>&1; then
  echo 'Please install NVM first - https://github.com/nvm-sh/nvm'
  exit 1
fi

echo 'Setup NVM'

nvm install-latest-npm >/dev/null 2>&1
nvm install >/dev/null 2>&1
nvm use >/dev/null 2>&1

echo 'Installing Node dependencies'

npm run install-clean >/dev/null 2>&1

echo 'Initialising ENV file'

if [[ ! -f .env ]]; then
  cp .env.example .env
fi

echo 'Setup completed'


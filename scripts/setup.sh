#!/bin/bash

# set -Ceuvx
set -euo pipefail

E_XCD=86  # Can't change directory
E_ROOT=88 # Ran as root (not allowed)

# Reject running as root
if [ "$(id -u)" -eq 0 ]; then
    echo "Error: this script must NOT be run as root. Run it as your normal user (do NOT use sudo)." >&2
    exit $E_ROOT
fi

# Ensure we have curl
if ! command -v curl >/dev/null 2>&1; then
    echo "curl is required but not installed. Please install curl and re-run." >&2
    exit 1
fi

if ! command -v git >/dev/null 2>&1; then
    echo "Error: git is required but not found. Install git and re-run." >&2
    exit 1
fi

# Set NVM dir for current user
: "${NVM_DIR:="$HOME/.nvm"}"
export NVM_DIR

# https://github.com/nvm-sh/nvm

# Install nvm if missing
if command -v nvm >/dev/null 2>&1; then
    echo "Using existing nvm from PATH."
else
    if ! command -v nvm >/dev/null 2>&1; then
        echo "nvm not found — installing into ${NVM_DIR}..."
        curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh
    fi
fi

# Source nvm for this script run
if [ -s "$NVM_DIR/nvm.sh" ]; then
    # shellcheck source=/dev/null
    . "$NVM_DIR/nvm.sh"
else
    echo "Error: $NVM_DIR/nvm.sh not found. Did nvm install correctly?" >&2
    exit 1
fi

if [ -s "$NVM_DIR/bash_completion" ]; then
    # shellcheck source=/dev/null
    . "$NVM_DIR/bash_completion"
fi

# Verify nvm is available
if ! command -v nvm >/dev/null 2>&1; then
    echo "Error: nvm still not available after sourcing $NVM_DIR/nvm.sh" >&2
    exit 1
fi

# Install the latest Node version (alias 'node' -> latest)
echo "Installing latest node via nvm..."
nvm install node

# Update repo (assumes you're running from the repo root)
echo "Running git pull..."
git pull --recurse-submodules || echo "git pull failed or nothing to pull — continuing."

# Paths
BACKEND="${PWD}/backend/"
FRONTEND="${PWD}/frontend/"

# Backend
if [ -d "$BACKEND" ]; then
    echo "Installing backend dependencies in $BACKEND..."
    cd "$BACKEND" || {
        echo "Cannot change to $BACKEND" >&2
        exit $E_XCD
    }
    npm install
    cd "$PWD" || true
else
    echo "Notice: backend directory not found at $BACKEND — skipping backend."
fi

# Frontend
if [ -d "$FRONTEND" ]; then
    echo "Installing frontend dependencies in $FRONTEND..."
    cd "$FRONTEND" || {
        echo "Cannot change to $FRONTEND" >&2
        exit $E_XCD
    }
    npm install
    cd "$PWD" || true
else
    echo "Notice: frontend directory not found at $FRONTEND — skipping frontend."
fi

exit 0

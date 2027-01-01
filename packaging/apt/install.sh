#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://mscoder50.github.io/APIxray/apt"
KEYRING_PATH="/etc/apt/keyrings/apixray.gpg"
SOURCES_PATH="/etc/apt/sources.list.d/apixray.list"
RELEASES_URL="https://github.com/MsCoder50/APIxray/releases/latest"

# Ensure apt-based Linux system
if ! command -v apt-get >/dev/null 2>&1; then
  echo "Error: apt-get was not found. This installer supports Debian/Ubuntu systems." >&2
  echo "You can download releases directly from: ${RELEASES_URL}" >&2
  exit 1
fi

# Check CPU architecture
ARCH="$(dpkg --print-architecture)"
if [[ "${ARCH}" != "amd64" ]]; then
  echo "Error: Unsupported architecture '${ARCH}'. Currently only amd64 packages are published." >&2
  echo "Releases: ${RELEASES_URL}" >&2
  exit 1
fi

# Use sudo only when not already running as root
if [[ "$(id -u)" -eq 0 ]]; then
  SUDO=()
elif command -v sudo >/dev/null 2>&1; then
  SUDO=(sudo)
else
  echo "Error: Please run this script as root or install sudo." >&2
  exit 1
fi

# Ensure curl and CA certificates are available
if ! command -v curl >/dev/null 2>&1 || [[ ! -e /etc/ssl/certs/ca-certificates.crt ]]; then
  echo "Installing prerequisite packages (ca-certificates, curl)..."
  "${SUDO[@]}" apt-get update -qq
  "${SUDO[@]}" apt-get install -y -qq ca-certificates curl
fi

echo "Adding APIxray APT signing key..."
"${SUDO[@]}" install -d -m 0755 /etc/apt/keyrings
TMP_KEY="$(mktemp)"
trap 'rm -f "${TMP_KEY}"' EXIT
curl -fsSL "${REPO_URL}/apixray.gpg" -o "${TMP_KEY}"
"${SUDO[@]}" install -m 0644 "${TMP_KEY}" "${KEYRING_PATH}"

echo "Adding APIxray APT repository..."
echo "deb [arch=amd64 signed-by=${KEYRING_PATH}] ${REPO_URL} stable main" | "${SUDO[@]}" tee "${SOURCES_PATH}" >/dev/null

echo "Updating package index for APIxray..."
"${SUDO[@]}" apt-get update \
  -o Dir::Etc::sourcelist="sources.list.d/apixray.list" \
  -o Dir::Etc::sourceparts="-" \
  -o APT::Get::List-Cleanup="0"

echo "Installing apixray..."
"${SUDO[@]}" apt-get install -y apixray

echo ""
echo "APIxray installed successfully!"
echo "Launch it from your application menu or run: apixray"
echo "Future updates will install automatically with: sudo apt update && sudo apt upgrade"

#!/usr/bin/env bash
set -euo pipefail

# Build a GPG-signed APT repository suitable for GitHub Pages deployment.
#
# Usage:
#   packaging/apt/build-repo.sh <deb-dir> <output-dir>
#
# Required environment variable:
#   APT_GPG_PRIVATE_KEY  Armored GPG private key for signing Release / InRelease.
#
# Optional environment variable:
#   APT_GPG_PASSPHRASE   Passphrase if the private key is encrypted.

DEB_DIR="${1:?Usage: $0 <deb-dir> <output-dir>}"
OUT_DIR="${2:?Usage: $0 <deb-dir> <output-dir>}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ -z "${APT_GPG_PRIVATE_KEY:-}" ]]; then
  echo "Error: APT_GPG_PRIVATE_KEY environment variable is required." >&2
  exit 1
fi

shopt -s nullglob
DEBS=("${DEB_DIR}"/*.deb)
shopt -u nullglob

if [[ ${#DEBS[@]} -eq 0 ]]; then
  echo "Error: No .deb files found in ${DEB_DIR}" >&2
  exit 1
fi

# Clean output layout
rm -rf "${OUT_DIR}"
APT_ROOT="${OUT_DIR}/apt"
POOL_DIR="${APT_ROOT}/pool/main/a/apixray"
DIST_DIR="${APT_ROOT}/dists/stable"
BIN_DIR="${DIST_DIR}/main/binary-amd64"
mkdir -p "${POOL_DIR}" "${BIN_DIR}"

# Copy .deb packages into the pool
for deb in "${DEBS[@]}"; do
  echo "Adding package: $(basename "${deb}")"
  cp -f "${deb}" "${POOL_DIR}/"
done

# Generate Packages and Packages.gz indexes (paths relative to APT_ROOT)
(
  cd "${APT_ROOT}"
  dpkg-scanpackages --multiversion --arch amd64 pool/main /dev/null > "dists/stable/main/binary-amd64/Packages"
  gzip -9c "dists/stable/main/binary-amd64/Packages" > "dists/stable/main/binary-amd64/Packages.gz"
)

# Generate Release metadata outside DIST_DIR so Release does not hash itself
RELEASE_TMP="$(mktemp)"
apt-ftparchive \
  -o APT::FTPArchive::Release::Origin="APIxray" \
  -o APT::FTPArchive::Release::Label="APIxray" \
  -o APT::FTPArchive::Release::Suite="stable" \
  -o APT::FTPArchive::Release::Codename="stable" \
  -o APT::FTPArchive::Release::Architectures="amd64" \
  -o APT::FTPArchive::Release::Components="main" \
  -o APT::FTPArchive::Release::Description="APIxray official APT repository" \
  release "${DIST_DIR}" > "${RELEASE_TMP}"
mv -f "${RELEASE_TMP}" "${DIST_DIR}/Release"

# Import signing key into an isolated temporary GNUPGHOME
GNUPG_TMP="$(mktemp -d)"
chmod 700 "${GNUPG_TMP}"
cleanup() {
  rm -rf "${GNUPG_TMP}"
}
trap cleanup EXIT

export GNUPGHOME="${GNUPG_TMP}"

gpg --batch --import <<< "${APT_GPG_PRIVATE_KEY}"

KEY_FPR="$(gpg --list-secret-keys --with-colons | awk -F: '/^fpr:/ {print $10; exit}')"
if [[ -z "${KEY_FPR}" ]]; then
  echo "Error: Could not find secret key fingerprint after import." >&2
  exit 1
fi

GPG_SIGN_ARGS=(--batch --yes --digest-algo SHA256 --default-key "${KEY_FPR}")
if [[ -n "${APT_GPG_PASSPHRASE:-}" ]]; then
  GPG_SIGN_ARGS+=(--pinentry-mode loopback --passphrase "${APT_GPG_PASSPHRASE}")
fi

# Sign Release -> Release.gpg (detached) and InRelease (clearsigned)
gpg "${GPG_SIGN_ARGS[@]}" -abs -o "${DIST_DIR}/Release.gpg" "${DIST_DIR}/Release"
gpg "${GPG_SIGN_ARGS[@]}" --clearsign -o "${DIST_DIR}/InRelease" "${DIST_DIR}/Release"

# Export public key in both binary keyring (.gpg) and ASCII-armored (.asc) formats
gpg --batch --yes --export "${KEY_FPR}" > "${APT_ROOT}/apixray.gpg"
gpg --batch --yes --armor --export "${KEY_FPR}" > "${APT_ROOT}/apixray.asc"

# Copy static landing page and installer script
cp -f "${SCRIPT_DIR}/install.sh" "${OUT_DIR}/install.sh"
chmod 755 "${OUT_DIR}/install.sh"
cp -f "${SCRIPT_DIR}/index.html" "${OUT_DIR}/index.html"
touch "${OUT_DIR}/.nojekyll"

echo "APT repository built successfully at ${OUT_DIR}"

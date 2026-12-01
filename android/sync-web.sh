#!/bin/bash
# AI Coding Mentor — copy the PWA web files into the Android project assets.
#
# Run from the PROJECT ROOT (the folder with index.html), e.g.:
#   bash android/sync-web.sh
#
# Why not plain `npx cap sync android`?
# This project uses webDir "." (the project root IS the web root), so a
# plain sync would also copy backend/ (with its node_modules, ~23 MB) and
# the android/ folder itself into the APK assets. This script copies only
# the web files, which is exactly what the APK needs.
#
# After this, build with:  cd android && ./gradlew assembleDebug

set -e
cd "$(dirname "$0")/.."

if [ ! -f index.html ] || [ ! -f capacitor.config.json ]; then
  echo "ERROR: run this from the project root (the folder containing index.html)." >&2
  exit 1
fi

DEST="android/app/src/main/assets/public"
rm -rf "$DEST"
mkdir -p "$DEST"

if command -v rsync >/dev/null 2>&1; then
  rsync -a \
    --exclude 'backend/' \
    --exclude 'android/' \
    --exclude 'node_modules/' \
    --exclude '.git/' \
    --exclude 'capacitor.config.json' \
    ./ "$DEST/"
else
  # Fallback without rsync: copy, then remove the excluded folders.
  cp -a . "$DEST/"
  rm -rf "$DEST/backend" "$DEST/android" "$DEST/node_modules" "$DEST/.git" "$DEST/capacitor.config.json"
fi

# Refresh the Capacitor config the native shell reads at runtime.
cp capacitor.config.json android/app/src/main/assets/capacitor.config.json

echo "Synced web files -> $DEST ($(du -sh "$DEST" | cut -f1))"
echo "Next: cd android && ./gradlew assembleDebug"

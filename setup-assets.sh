#!/bin/bash
# Usage: ./setup-assets.sh big-sam-tuition-centre
# Copies brand assets from Webdesign_bot/Tuition_Brand_Assets/{slug}/ into brand_assets/

SLUG="$1"

if [ -z "$SLUG" ]; then
  echo "Usage: ./setup-assets.sh <school-slug>"
  echo "Example: ./setup-assets.sh big-sam-tuition-centre"
  exit 1
fi

SRC="/Users/jerielpoh/Claud_Code/Webdesign_bot/Tuition_Brand_Assets/$SLUG"
DEST="/Users/jerielpoh/Claud_Code/Webdesign_Bot/brand_assets"

if [ ! -d "$SRC" ]; then
  echo "Error: No assets found at $SRC"
  exit 1
fi

cp "$SRC/logo.png" "$DEST/logo.png" 2>/dev/null && echo "Copied logo.png" || echo "Warning: logo.png not found"
cp "$SRC/brand.json" "$DEST/brand.json" 2>/dev/null && echo "Copied brand.json" || echo "Warning: brand.json not found"

echo "Assets ready for: $SLUG"

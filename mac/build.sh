#!/bin/bash
# Construit l'app Mac « Me » sans Xcode : les outils en ligne de commande d'Apple suffisent
# (xcode-select --install). App universelle (Intel + Apple Silicon), signée localement.
#   ./mac/build.sh             → mac/build/Me.app
#   ./mac/build.sh --install   → et l'installe dans /Applications puis l'ouvre (tes données sont gardées)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(dirname "$HERE")"
cd "$ROOT"

echo "▸ Assemblage de l'app web (build.py)"
python3 build.py >/dev/null
[ -f "$HERE/AppIcon.icns" ] || python3 gen_icons.py --mac

OUT="$HERE/build"
APP="$OUT/Me.app"
SDK="$(xcrun --show-sdk-path)"
rm -rf "$OUT"
mkdir -p "$OUT/obj"

ARCHS=()
for ARCH in x86_64 arm64; do
  echo "▸ Compilation Swift ($ARCH)"
  if swiftc -O -parse-as-library -swift-version 5 -sdk "$SDK" -target "$ARCH-apple-macos13.0" \
       "$HERE"/Sources/*.swift -o "$OUT/obj/Me-$ARCH"; then
    ARCHS+=("$OUT/obj/Me-$ARCH")
  elif [ "$ARCH" = "$(uname -m)" ]; then
    echo "Échec de la compilation pour ce Mac ($ARCH)" >&2; exit 1
  fi
done

echo "▸ Paquet Me.app"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web"
lipo -create "${ARCHS[@]}" -output "$APP/Contents/MacOS/Me"
cp "$HERE/Info.plist" "$APP/Contents/Info.plist"
printf 'APPL????' > "$APP/Contents/PkgInfo"
cp "$HERE/AppIcon.icns" "$APP/Contents/Resources/AppIcon.icns"
cp "$HERE/web/index.html" "$APP/Contents/Resources/web/index.html"
mkdir -p "$APP/Contents/Resources/web/vendor"
cp "$HERE/web/vendor/"*.js "$APP/Contents/Resources/web/vendor/"
codesign --force --sign - --timestamp=none "$APP"
codesign --verify "$APP"
echo "✓ $APP ($(lipo -archs "$APP/Contents/MacOS/Me"))"

if [ "${1:-}" = "--install" ]; then
  DEST="/Applications/Me.app"
  # Me ouvert ? on le quitte proprement (il écrit ses données avant de se fermer)
  if pgrep -f "$DEST/Contents/MacOS/Me" >/dev/null; then
    pkill -TERM -f "$DEST/Contents/MacOS/Me" || true
    for _ in $(seq 1 50); do pgrep -f "$DEST/Contents/MacOS/Me" >/dev/null || break; sleep 0.1; done
  fi
  rm -rf "$DEST"
  cp -R "$APP" "$DEST"
  echo "✓ Installée : $DEST"
  # macOS met un instant à oublier l'ancienne version (erreur -600) : on la ré-enregistre et on réessaie
  LSREG=/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister
  [ -x "$LSREG" ] && "$LSREG" -f "$DEST" >/dev/null 2>&1 || true
  for i in 1 2 3 4 5 6; do
    if open "$DEST" 2>/dev/null; then echo "✓ Me est lancée"; break; fi
    [ "$i" = 6 ] && echo "⚠︎ Ouvre Me toi-même depuis le dossier Applications."
    sleep 1
  done
fi

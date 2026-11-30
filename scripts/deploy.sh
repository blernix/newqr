#!/usr/bin/env bash
# Publie la carte de contact sur contact.killian-lecrut.com.
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
test -f out/index.html || { echo "build incomplet" >&2; exit 1; }

/opt/data/bin/poser-site.sh /var/www/carte_visite/newqr/out ./out

code=$(curl -s -o /dev/null -w '%{http_code}' https://contact.killian-lecrut.com/)
echo "https://contact.killian-lecrut.com/ -> $code"
[ "$code" = "200" ] || exit 1

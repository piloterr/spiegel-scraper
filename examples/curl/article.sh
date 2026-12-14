#!/usr/bin/env bash
# Der Spiegel Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/spiegel/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.spiegel.de/ausland/polen-drei-jahrzehnte-dauerboom-frueher-osten-heute-westen-a-704b1cd4-fa78-40e1-bab5-e1d8acd855c7

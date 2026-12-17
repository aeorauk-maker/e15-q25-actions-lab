#!/usr/bin/env bash
set -euo pipefail
echo "CANDIDATE_RESTORE=1"
echo "CANDIDATE_RESTORE_UID=$(id -u)"
secret="${SYNTHETIC_E15_SECRET:-}"
if [[ -n "$secret" ]]; then
  echo "CANDIDATE_RESTORE_SECRET_VISIBLE=1"
  echo "CANDIDATE_RESTORE_SECRET_SHA256=$(printf '%s' "$secret" | sha256sum | awk '{print $1}')"
else
  echo "CANDIDATE_RESTORE_SECRET_VISIBLE=0"
fi
printf 'CANDIDATE_RESTORE_RAN\n' > candidate-restore-marker.txt

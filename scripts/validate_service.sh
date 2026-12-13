#!/bin/bash
set -e
for i in {1..12}; do
  if curl -fsS http://localhost:3000/health; then
    exit 0
  fi
  sleep 5
done
exit 1

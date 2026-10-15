#!/usr/bin/env bash
set -euo pipefail
rollback_compose=''
trap 'if [[ -n $rollback_compose ]]; then rm -f "$rollback_compose"; fi' EXIT

# The SSH forced command passes only the requested GitHub commit SHA.
main() {
  if [[ $# != 1 || ! $1 =~ ^[0-9a-f]{40}$ ]]; then
    echo 'Expected one full commit SHA' >&2
    exit 2
  fi
  local revision=$1
  cd /home/apo100l/app/apo100l.ru
  mkdir -p /home/apo100l/.cache
  exec 9>/home/apo100l/.cache/apo100l-ru-deploy.lock
  flock -w 600 9

  if [[ -n $(git status --porcelain) ]]; then
    echo 'Deployment stopped: server checkout has local changes' >&2
    exit 1
  fi
  git fetch --no-tags origin main
  if [[ $revision != $(git rev-parse origin/main) ]]; then
    echo 'Skipping superseded commit; only the current main can be deployed'
    exit 0
  fi

  local container previous_image
  rollback_compose=$(mktemp /tmp/apo100l-ru-rollback.XXXXXX.yml)
  container=$(docker compose -f docker-compose.prod.yml ps -q web)
  if [[ -n $container ]]; then
    previous_image=$(docker inspect --format '{{.Image}}' "$container")
    docker tag "$previous_image" apo100l-web:rollback
    IMAGE_TAG=rollback docker compose -f docker-compose.prod.yml config > "$rollback_compose"
  fi

  git merge --ff-only "$revision"
  export IMAGE_TAG=$revision
  docker compose -f docker-compose.prod.yml config --quiet
  docker compose -f docker-compose.prod.yml build web
  if ! docker compose -f docker-compose.prod.yml up -d --no-build --wait --wait-timeout 120; then
    docker compose -f docker-compose.prod.yml logs --tail=50 web || true
    if [[ -s $rollback_compose ]]; then
      echo 'Deployment failed; restoring the previous container image and configuration' >&2
      docker compose --project-directory "$PWD" -f "$rollback_compose" \
        up -d --no-build --wait --wait-timeout 120
    fi
    exit 1
  fi
  docker compose -f docker-compose.prod.yml ps
  echo "Deployed $revision"
}

main "$@"

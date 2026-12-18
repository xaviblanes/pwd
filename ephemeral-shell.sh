#!/bin/sh
# Espera a que el DinD esté listo (máx. 30 s)
i=0
until docker info >/dev/null 2>&1; do
  i=$((i+1))
  if [ "$i" -ge 30 ]; then
    echo "DinD no responde en $DOCKER_HOST, abriendo shell local."
    exec bash --norc
  fi
  sleep 1
done

exec docker run -it --rm \
  --memory 2048m --cpus 2 --pids-limit 256 \
  --add-host dind:host-gateway \
  -e DOCKER_HOST=tcp://dind:2375 \
  docker:27-cli sh

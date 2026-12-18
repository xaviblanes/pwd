FROM dumbwareio/dumbterm:latest

COPY --from=docker:27-cli /usr/local/bin/docker /usr/local/bin/docker
COPY ephemeral-shell.sh /usr/local/bin/ephemeral-shell.sh

RUN chmod +x /usr/local/bin/ephemeral-shell.sh && \
    echo '[ -z "$EPHEMERAL" ] && export EPHEMERAL=1 && exec /usr/local/bin/ephemeral-shell.sh' >> /root/.bashrc

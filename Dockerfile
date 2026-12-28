FROM node:22-alpine

LABEL org.opencontainers.image.source="https://github.com/maanisingh/northfield-compliance-skills"
LABEL org.opencontainers.image.title="Northfield Software Compliance & FinOps MCP Bridge"
LABEL org.opencontainers.image.authors="support@northfieldsoftware.co.uk"

WORKDIR /app

COPY package.json ./
COPY bin ./bin

RUN chmod +x /app/bin/northfield-mcp.mjs

USER node

ENV NORTHFIELD_MCP_URL="https://northfieldsoftware.co.uk/mcp"

ENTRYPOINT ["node", "/app/bin/northfield-mcp.mjs"]

FROM node:24-bookworm-slim AS compile
WORKDIR /desk
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/
RUN npm install --prefix backend --omit=dev && npm install --prefix frontend
COPY frontend/ ./frontend/
RUN npm run build --prefix frontend
COPY backend/ ./backend/

FROM mongo:7.0-jammy
COPY --from=compile /usr/local/bin/node /usr/local/bin/node
WORKDIR /desk
COPY --from=compile /desk/frontend/dist ./frontend/dist
COPY --from=compile /desk/backend ./backend
USER mongodb
ENV PORT=10000 LOCAL_DEMO=yes
EXPOSE 10000
ENTRYPOINT ["node", "backend/server.js"]

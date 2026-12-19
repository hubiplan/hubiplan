# Entwicklungs-Container: Vite-Dev-Server mit Weiterleitung ans Backend.
# Für den Produktivbetrieb kommt später ein eigener Build (statische Dateien) dazu.
FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f

WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev"]

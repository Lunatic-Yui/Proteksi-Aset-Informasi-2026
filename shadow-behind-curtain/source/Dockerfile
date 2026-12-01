FROM node:22-alpine

WORKDIR /app
COPY main.js flag.txt ./
COPY web ./web

EXPOSE 1000
CMD ["node", "main.js"]
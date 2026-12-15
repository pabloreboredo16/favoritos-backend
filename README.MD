## Iniciar node
npm init -y

## Instalar la dependencia de Express
npm i express

## Instalar la dependencia de TypeScript
npm install --save-dev typescript tsx @types/express @types/node

## Añadimos los scripts de ejecucion
```
"dev": "tsx watch src/server.ts",
"build":  "tsc",
"start": "node dist/server.js"
``` 

## Arrancar el contenedor de bd
docker compose up -d
docker compose ps

## Comprobar si mi bd esta encendida y funciona
docker compose exec db psql -U postgres -d favoritos

## Instalar la dependencia de postgres (driver de conexion)
npm i pg
npm i -D @types/pg

## Instalar la dependencia argon2 para encriptar contraseñas
npm i argon2

## Instalar la dependencia del validador zod
npm i zod
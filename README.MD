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
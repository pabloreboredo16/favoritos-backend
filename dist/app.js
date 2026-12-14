"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
// endpoint --> http://localhost:3000/prueba 
app.get('/prueba', (_req, res) => {
    res.status(200).send('el servidor funciona');
});
// endpoint --> http://localhost:3000/api/health
app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});
exports.default = app;

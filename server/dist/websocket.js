"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWebSocketServer = void 0;
const ws_1 = require("ws");
const createWebSocketServer = (server) => {
    const wss = new ws_1.WebSocketServer({ server });
    wss.on('connection', (ws) => {
        console.log('Client connected');
        ws.on('message', (message) => {
            console.log(`Received message: ${message}`);
            ws.send(`Echo: ${message}`);
        });
        ws.on('close', () => {
            console.log('Client disconnected');
        });
    });
};
exports.createWebSocketServer = createWebSocketServer;

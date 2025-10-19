"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const config = {
    development: {
        client: 'sqlite3',
        connection: {
            filename: path_1.default.join(__dirname, '../dev.sqlite3')
        },
        useNullAsDefault: true,
        migrations: {
            directory: path_1.default.join(__dirname, './db/migrations')
        }
    }
};
exports.default = config;

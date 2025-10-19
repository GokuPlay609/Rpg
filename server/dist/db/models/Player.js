"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
const objection_1 = require("objection");
const path_1 = __importDefault(require("path"));
class Player extends objection_1.Model {
}
exports.Player = Player;
Player.tableName = 'players';
Player.relationMappings = {
    user: {
        relation: objection_1.Model.BelongsToOneRelation,
        modelClass: path_1.default.join(__dirname, 'User'),
        join: {
            from: 'players.user_id',
            to: 'users.id'
        }
    }
};

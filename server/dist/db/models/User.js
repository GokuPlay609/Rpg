"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const objection_1 = require("objection");
const path_1 = __importDefault(require("path"));
class User extends objection_1.Model {
}
exports.User = User;
User.tableName = 'users';
User.relationMappings = {
    player: {
        relation: objection_1.Model.HasOneRelation,
        modelClass: path_1.default.join(__dirname, 'Player'),
        join: {
            from: 'users.id',
            to: 'players.user_id'
        }
    }
};

import { Model } from 'objection';
import { Player } from './Player';

export class User extends Model {
    static tableName = 'users';

    id!: number;
    username!: string;
    password_hash!: string;

    static relationMappings = {
        player: {
            relation: Model.HasOneRelation,
            modelClass: Player,
            join: {
                from: 'users.id',
                to: 'players.user_id'
            }
        }
    };
}
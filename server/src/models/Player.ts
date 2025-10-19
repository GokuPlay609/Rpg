import { Model } from 'objection';
import { User } from './User';
import { PlayerStat } from './PlayerStat';

export class Player extends Model {
    static tableName = 'players';

    id!: number;
    user_id!: number;
    x!: number;
    y!: number;

    static relationMappings = {
        user: {
            relation: Model.BelongsToOneRelation,
            modelClass: User,
            join: {
                from: 'players.user_id',
                to: 'users.id'
            }
        },
        stats: {
            relation: Model.HasManyRelation,
            modelClass: PlayerStat,
            join: {
                from: 'players.id',
                to: 'player_stats.player_id'
            }
        }
    };
}
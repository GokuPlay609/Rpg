import { Model } from 'objection';
import { Player } from './Player';
import { Stat } from './Stat';

export class PlayerStat extends Model {
    static tableName = 'player_stats';

    id!: number;
    player_id!: number;
    stat_id!: number;
    value!: number;

    static relationMappings = {
        player: {
            relation: Model.BelongsToOneRelation,
            modelClass: Player,
            join: {
                from: 'player_stats.player_id',
                to: 'players.id'
            }
        },
        stat: {
            relation: Model.BelongsToOneRelation,
            modelClass: Stat,
            join: {
                from: 'player_stats.stat_id',
                to: 'stats.id'
            }
        }
    };
}
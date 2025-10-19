import { Model } from 'objection';
import { PlayerStat } from './PlayerStat';

export class Stat extends Model {
    static tableName = 'stats';

    id!: number;
    name!: string;

    static relationMappings = {
        player_stats: {
            relation: Model.HasManyRelation,
            modelClass: PlayerStat,
            join: {
                from: 'stats.id',
                to: 'player_stats.stat_id'
            }
        }
    };
}
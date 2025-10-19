import { Model } from 'objection';
import { Player } from './Player';

export class Stat extends Model {
    static tableName = 'stats';

    id!: number;
    name!: string;
    value!: number;
    playerId!: number;

    player?: Player;

    static relationMappings = () => ({
        player: {
            relation: Model.BelongsToOneRelation,
            modelClass: Player,
            join: {
                from: 'stats.playerId',
                to: 'players.id'
            }
        }
    });
}
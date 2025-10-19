import { Model } from 'objection';
import path from 'path';

export class Player extends Model {
  static tableName = 'players';

  id!: number;
  user_id!: number;
  x!: number;
  y!: number;
  created_at!: string;
  updated_at!: string;

  static relationMappings = {
    user: {
      relation: Model.BelongsToOneRelation,
      modelClass: path.join(__dirname, 'User'),
      join: {
        from: 'players.user_id',
        to: 'users.id'
      }
    }
  };
}
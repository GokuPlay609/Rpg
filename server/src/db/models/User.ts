import { Model } from 'objection';
import path from 'path';

export class User extends Model {
  static tableName = 'users';

  id!: number;
  username!: string;
  password_hash!: string;
  created_at!: string;
  updated_at!: string;

  static relationMappings = {
    player: {
      relation: Model.HasOneRelation,
      modelClass: path.join(__dirname, 'Player'),
      join: {
        from: 'users.id',
        to: 'players.user_id'
      }
    }
  };
}
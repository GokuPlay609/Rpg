import { Model } from 'objection';

export class User extends Model {
  static tableName = 'users';

  id!: number;
  username!: string;
  password_hash!: string;
  created_at!: string;
  updated_at!: string;
}
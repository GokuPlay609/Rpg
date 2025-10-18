import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from './db/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'your-default-secret';

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 10);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (user: User): string => {
  return jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
};
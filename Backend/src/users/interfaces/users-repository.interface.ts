import { Types } from 'mongoose';
import { User } from '../schemas/user.schema';

export interface IUserEntity extends Omit<User, '_id'> {
  _id?: string | Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICreateUserData {
  name: string;
  email: string;
  password: string;
}

export interface IUsersRepository {
  create(userData: ICreateUserData): Promise<IUserEntity>;
  findByEmail(email: string): Promise<IUserEntity | null>;
  findById(id: string): Promise<IUserEntity | null>;
  existsByEmail(email: string): Promise<boolean>;
}
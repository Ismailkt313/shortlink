import { Types } from 'mongoose';
import { Url } from '../schemas/url.schema';

export interface IUrlEntity extends Omit<Url, '_id' | 'userId'> {
  _id?: string | Types.ObjectId;
  userId: string | Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICreateUrlData {
  originalUrl: string;
  shortCode: string;
  userId: string;
}

export interface IUrlsRepository {
  create(urlData: ICreateUrlData): Promise<IUrlEntity>;
  findByShortCode(shortCode: string): Promise<IUrlEntity | null>;
  findById(id: string): Promise<IUrlEntity | null>;
  findByUserId(userId: string): Promise<IUrlEntity[]>;
  findByOriginalUrlAndUserId(
    originalUrl: string,
    userId: string,
  ): Promise<IUrlEntity | null>;
  incrementClicks(id: string): Promise<IUrlEntity | null>;
  deleteById(id: string, userId: string): Promise<boolean>;
}

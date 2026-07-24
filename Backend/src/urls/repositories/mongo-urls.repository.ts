import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Url, UrlDocument } from '../schemas/url.schema';
import {
  IUrlsRepository,
  ICreateUrlData,
  IUrlEntity,
} from '../interfaces/urls-repository.interface';

@Injectable()
export class MongoUrlsRepository implements IUrlsRepository {
  constructor(
    @InjectModel(Url.name)
    private readonly urlModel: Model<UrlDocument>,
  ) {}

  async create(urlData: ICreateUrlData): Promise<IUrlEntity> {
    const createdUrl = new this.urlModel({
      originalUrl: urlData.originalUrl,
      shortCode: urlData.shortCode,
      userId: new Types.ObjectId(urlData.userId),
    });
    const savedDoc = await createdUrl.save();
    return savedDoc.toObject();
  }

  async findByShortCode(shortCode: string): Promise<IUrlEntity | null> {
    const urlDoc = await this.urlModel.findOne({ shortCode }).exec();
    return urlDoc ? urlDoc.toObject() : null;
  }

  async findById(id: string): Promise<IUrlEntity | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const urlDoc = await this.urlModel.findById(id).exec();
    return urlDoc ? urlDoc.toObject() : null;
  }

  async findByUserId(userId: string): Promise<IUrlEntity[]> {
    if (!Types.ObjectId.isValid(userId)) return [];
    const urlDocs = await this.urlModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ createdAt: -1 })
      .exec();
    return urlDocs.map((doc) => doc.toObject());
  }

  async findByOriginalUrlAndUserId(
    originalUrl: string,
    userId: string,
  ): Promise<IUrlEntity | null> {
    if (!Types.ObjectId.isValid(userId)) return null;
    const urlDoc = await this.urlModel
      .findOne({
        originalUrl,
        userId: new Types.ObjectId(userId),
      })
      .exec();
    return urlDoc ? urlDoc.toObject() : null;
  }

  async incrementClicks(id: string): Promise<IUrlEntity | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const updatedDoc = await this.urlModel
      .findByIdAndUpdate(
        id,
        { $inc: { clicks: 1 } },
        { new: true },
      )
      .exec();
    return updatedDoc ? updatedDoc.toObject() : null;
  }

  async deleteById(id: string, userId: string): Promise<boolean> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(userId)) {
      return false;
    }
    const result = await this.urlModel
      .deleteOne({
        _id: new Types.ObjectId(id),
        userId: new Types.ObjectId(userId),
      })
      .exec();
    return result.deletedCount > 0;
  }
}

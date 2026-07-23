import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';
import {
  IUsersRepository,
  ICreateUserData,
  IUserEntity,
} from '../interfaces/users-repository.interface';

@Injectable()
export class MongoUsersRepository implements IUsersRepository {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(userData: ICreateUserData): Promise<IUserEntity> {
    const createdUser = new this.userModel(userData);
    const savedDoc = await createdUser.save();
    return savedDoc.toObject();
  }

  async findByEmail(email: string): Promise<IUserEntity | null> {
    const user = await this.userModel.findOne({ email }).exec();
    return user ? user.toObject() : null;
  }

  async findById(id: string): Promise<IUserEntity | null> {
    const user = await this.userModel.findById(id).exec();
    return user ? user.toObject() : null;
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.userModel
      .countDocuments({ email: email.toLowerCase() })
      .exec();
    return count > 0;
  }
}
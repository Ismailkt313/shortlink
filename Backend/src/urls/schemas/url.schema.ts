import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UrlDocument = HydratedDocument<Url>;

@Schema({
  timestamps: true,
})
export class Url {
  @Prop({
    required: true,
    trim: true,
  })
  originalUrl!: string;

  @Prop({
    required: true,
    unique: true,
    index: true,
    trim: true,
  })
  shortCode!: string;

  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  })
  userId!: Types.ObjectId;

  @Prop({
    required: true,
    default: 0,
  })
  clicks!: number;
}

export const UrlSchema = SchemaFactory.createForClass(Url);

import { IsNotEmpty, IsUrl } from 'class-validator';

export class CreateUrlDto {
  @IsUrl({}, { message: 'Must be a valid URL starting with http:// or https://' })
  @IsNotEmpty({ message: 'Original URL is required' })
  originalUrl!: string;
}

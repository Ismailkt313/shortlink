import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema';
import { USER_REPOSITORY } from './constants/users.constants';
import { MongoUsersRepository } from './repositories/mongo-users.repository';
import { UsersService } from './services/users.service';
import { UsersController } from './controllers/users.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),
  ],
  controllers: [UsersController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: MongoUsersRepository,
    },
    UsersService,
  ],
  exports: [UsersService, USER_REPOSITORY],
})
export class UsersModule {}
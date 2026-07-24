import {
  Injectable,
  Inject,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { USER_REPOSITORY } from '../constants/users.constants';
import type {
  IUsersRepository,
  IUserEntity,
  ICreateUserData,
} from '../interfaces/users-repository.interface';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly usersRepository: IUsersRepository,
  ) {}

  async createUser(userData: ICreateUserData): Promise<IUserEntity> {
    const exists = await this.usersRepository.existsByEmail(userData.email);
    if (exists) {
      throw new ConflictException('User with this email already exists');
    }
    return this.usersRepository.create(userData);
  }

  async findByEmail(email: string): Promise<IUserEntity | null> {
    return this.usersRepository.findByEmail(email.toLowerCase());
  }

  async findById(id: string): Promise<IUserEntity> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}

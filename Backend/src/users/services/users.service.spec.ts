import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { USER_REPOSITORY } from '../constants/users.constants';
import { IUsersRepository } from '../interfaces/users-repository.interface';

describe('UsersService', () => {
  let service: UsersService;
  let repository: jest.Mocked<IUsersRepository>;

  beforeEach(async () => {
    const mockRepository: jest.Mocked<IUsersRepository> = {
      create: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
      existsByEmail: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: USER_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get(USER_REPOSITORY);
  });

  it('should create user when email does not exist', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedpassword',
    };

    repository.existsByEmail.mockResolvedValue(false);
    repository.create.mockResolvedValue({
      _id: '507f1f77bcf86cd799439011',
      ...userData,
    });

    const result = await service.createUser(userData);

    expect(repository.existsByEmail).toHaveBeenCalledWith(userData.email);
    expect(repository.create).toHaveBeenCalledWith(userData);
    expect(result._id).toBe('507f1f77bcf86cd799439011');
  });

  it('should throw ConflictException when creating user with existing email', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedpassword',
    };

    repository.existsByEmail.mockResolvedValue(true);

    await expect(service.createUser(userData)).rejects.toThrow(ConflictException);
  });

  it('should find user by id or throw NotFoundException', async () => {
    repository.findById.mockResolvedValueOnce(null);
    await expect(service.findById('invalid-id')).rejects.toThrow(NotFoundException);

    const mockUser = {
      _id: '123',
      name: 'Jane',
      email: 'jane@example.com',
      password: 'pass',
    };
    repository.findById.mockResolvedValueOnce(mockUser);

    const found = await service.findById('123');
    expect(found).toEqual(mockUser);
  });
});

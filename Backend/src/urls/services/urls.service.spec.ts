import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { UrlsService } from './urls.service';
import { URL_REPOSITORY } from '../constants/urls.constants';
import { IUrlsRepository } from '../interfaces/urls-repository.interface';

describe('UrlsService', () => {
  let service: UrlsService;
  let repository: jest.Mocked<IUrlsRepository>;

  beforeEach(async () => {
    const mockRepository: jest.Mocked<IUrlsRepository> = {
      create: jest.fn(),
      findByShortCode: jest.fn(),
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findByOriginalUrlAndUserId: jest.fn(),
      incrementClicks: jest.fn(),
      deleteById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UrlsService,
        {
          provide: URL_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UrlsService>(UrlsService);
    repository = module.get(URL_REPOSITORY);
  });

  it('should create short URL', async () => {
    repository.findByOriginalUrlAndUserId.mockResolvedValue(null);
    repository.findByShortCode.mockResolvedValue(null);
    repository.create.mockResolvedValue({
      _id: 'url_1',
      originalUrl: 'https://google.com',
      shortCode: 'abc1234',
      userId: 'user_1' as any,
      clicks: 0,
    });

    const result = await service.createShortUrl('https://google.com', 'user_1');

    expect(repository.create).toHaveBeenCalled();
    expect(result.originalUrl).toBe('https://google.com');
  });

  it('should throw ConflictException if originalUrl already exists for user', async () => {
    repository.findByOriginalUrlAndUserId.mockResolvedValue({
      _id: 'url_1',
      originalUrl: 'https://google.com',
      shortCode: 'abc1234',
      userId: 'user_1' as any,
      clicks: 0,
    });

    await expect(
      service.createShortUrl('https://google.com', 'user_1'),
    ).rejects.toThrow(ConflictException);
  });

  it('should resolve short code and increment click count', async () => {
    repository.findByShortCode.mockResolvedValue({
      _id: 'url_1',
      originalUrl: 'https://google.com',
      shortCode: 'abc1234',
      userId: 'user_1' as any,
      clicks: 5,
    });

    const result = await service.resolveShortCode('abc1234');

    expect(repository.incrementClicks).toHaveBeenCalledWith('url_1');
    expect(result.shortCode).toBe('abc1234');
  });

  it('should throw NotFoundException if short code does not exist', async () => {
    repository.findByShortCode.mockResolvedValue(null);

    await expect(service.resolveShortCode('nonexistent')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should throw ForbiddenException if user accesses another user URL', async () => {
    repository.findById.mockResolvedValue({
      _id: 'url_1',
      originalUrl: 'https://google.com',
      shortCode: 'abc1234',
      userId: 'owner_user_id' as any,
      clicks: 0,
    });

    await expect(service.getUrlById('url_1', 'other_user_id')).rejects.toThrow(
      ForbiddenException,
    );
  });
});

import {
  Injectable,
  Inject,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { URL_REPOSITORY } from '../constants/urls.constants';
import type {
  IUrlsRepository,
  IUrlEntity,
} from '../interfaces/urls-repository.interface';
import { generateShortCode } from '../../common/utils/nanoid.util';

@Injectable()
export class UrlsService {
  constructor(
    @Inject(URL_REPOSITORY)
    private readonly urlsRepository: IUrlsRepository,
  ) {}

  async createShortUrl(
    originalUrl: string,
    userId: string,
  ): Promise<IUrlEntity> {
    const existingUrl = await this.urlsRepository.findByOriginalUrlAndUserId(
      originalUrl,
      userId,
    );
    if (existingUrl) {
      throw new ConflictException(
        'A short link for this destination URL already exists in your account',
      );
    }

    let shortCode = generateShortCode(7);
    let attempts = 0;
    const maxAttempts = 5;

    while (attempts < maxAttempts) {
      const existing = await this.urlsRepository.findByShortCode(shortCode);
      if (!existing) {
        break;
      }
      shortCode = generateShortCode(7);
      attempts++;
    }

    if (attempts >= maxAttempts) {
      shortCode = generateShortCode(10);
    }

    return this.urlsRepository.create({
      originalUrl,
      shortCode,
      userId,
    });
  }

  async resolveShortCode(shortCode: string): Promise<IUrlEntity> {
    const urlRecord = await this.urlsRepository.findByShortCode(shortCode);
    if (!urlRecord) {
      throw new NotFoundException('Short URL not found');
    }
    if (urlRecord._id) {
      await this.urlsRepository.incrementClicks(urlRecord._id.toString());
    }
    return urlRecord;
  }

  async getUserUrls(userId: string): Promise<IUrlEntity[]> {
    return this.urlsRepository.findByUserId(userId);
  }

  async getUrlById(id: string, userId: string): Promise<IUrlEntity> {
    const urlRecord = await this.urlsRepository.findById(id);
    if (!urlRecord) {
      throw new NotFoundException('URL not found');
    }
    if (urlRecord.userId.toString() !== userId) {
      throw new ForbiddenException('Access to this URL resource is forbidden');
    }
    return urlRecord;
  }

  async deleteUrl(id: string, userId: string): Promise<void> {
    const deleted = await this.urlsRepository.deleteById(id, userId);
    if (!deleted) {
      const exists = await this.urlsRepository.findById(id);
      if (!exists) {
        throw new NotFoundException('URL not found');
      }
      throw new ForbiddenException('You are not authorized to delete this URL');
    }
  }
}

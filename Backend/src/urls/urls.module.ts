import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Url, UrlSchema } from './schemas/url.schema';
import { URL_REPOSITORY } from './constants/urls.constants';
import { MongoUrlsRepository } from './repositories/mongo-urls.repository';
import { UrlsService } from './services/urls.service';
import { UrlsController } from './controllers/urls.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Url.name,
        schema: UrlSchema,
      },
    ]),
  ],
  controllers: [UrlsController],
  providers: [
    {
      provide: URL_REPOSITORY,
      useClass: MongoUrlsRepository,
    },
    UrlsService,
  ],
  exports: [UrlsService, URL_REPOSITORY],
})
export class UrlsModule {}
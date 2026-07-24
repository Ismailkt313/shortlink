import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { UrlsService } from '../services/urls.service';
import { CreateUrlDto } from '../dto/create-url.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import type { JwtPayload } from '../../auth/interfaces/jwt-payload.interface';

@Controller('urls')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @Post()
  async createShortUrl(
    @CurrentUser() user: JwtPayload,
    @Body() createUrlDto: CreateUrlDto,
  ) {
    return this.urlsService.createShortUrl(
      createUrlDto.originalUrl,
      user.sub,
    );
  }

  @Get()
  async getUserUrls(@CurrentUser() user: JwtPayload) {
    return this.urlsService.getUserUrls(user.sub);
  }

  @Public()
  @Get('r/:shortCode')
  async redirectShortUrl(
    @Param('shortCode') shortCode: string,
    @Res() res: Response,
  ) {
    const urlRecord = await this.urlsService.resolveShortCode(shortCode);
    return res.redirect(HttpStatus.FOUND, urlRecord.originalUrl);
  }

  @Public()
  @Get('info/:shortCode')
  async getUrlInfo(@Param('shortCode') shortCode: string) {
    return this.urlsService.resolveShortCode(shortCode);
  }

  @Get(':id')
  async getUrlById(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.urlsService.getUrlById(id, user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUrl(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    await this.urlsService.deleteUrl(id, user.sub);
  }
}

import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { envConfig } from './env.config';

export const DatabaseConfig = [
  ConfigModule.forRoot({
    isGlobal: true,
    load: [envConfig],
  }),

  MongooseModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => ({
      uri: configService.get<string>('MONGO_URI'),
    }),
  }),
];
import { Module } from '@nestjs/common';

import { AppService } from './app.service';
import { AppController } from './app.controller';
import { VideoGateway } from './video.gateway';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService,VideoGateway],
})
export class AppModule {}

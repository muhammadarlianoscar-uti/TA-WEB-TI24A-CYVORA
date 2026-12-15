import { Module } from '@nestjs/common';
import { DocsController } from './docs/docs.controller.js';

@Module({
  imports: [],
  controllers: [DocsController],
  providers: [],
})
export class AppModule {}

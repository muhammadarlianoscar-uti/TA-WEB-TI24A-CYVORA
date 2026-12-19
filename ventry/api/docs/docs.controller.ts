import { Controller, Get } from '@nestjs/common';
import openApiSpec from './openapi.json' with { type: 'json' };

@Controller('docs')
export class DocsController {
  @Get()
  getApiDocs() {
    return openApiSpec;
  }
}
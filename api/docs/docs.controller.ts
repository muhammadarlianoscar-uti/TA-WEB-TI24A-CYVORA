import { Controller, Get } from '@nestjs/common';
// import * as openApiSpec from './openapi.json';

@Controller('docs')
export class DocsController {
  @Get()
  getApiDocs() {
    // return openApiSpec;
  }
}
import { Controller, Get, Param, Query } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { QueryEventsDto } from './dto/query-events.dto.js';

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  @Get()
  getEvents(@Query() query: QueryEventsDto) {
    return this.eventsService.findAll(query);
  }

  @Get('categories')
  getCategories() {
    return this.eventsService.getCategories();
  }

  @Get(':id')
  getEventDetail(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }
}
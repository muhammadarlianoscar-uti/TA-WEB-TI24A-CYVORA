import { Controller, Get, Param, Query } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { QueryEventsDto } from './dto/query-events.dto.js';

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  // GET ALL EVENTS
  @Get()
  getEvents(@Query() query: QueryEventsDto) {
    return this.eventsService.findAll(query);
  }

  // GET EVENT CATEGORIES
  @Get('categories')
  getCategories() {
    return this.eventsService.getCategories();
  }

  // GET FEATURED EVENTS
  @Get('featured')
  getFeaturedEvents() {
    return this.eventsService.getFeaturedEvents();
  }

  // GET AVAILABLE CITIES
  @Get('cities')
  getCities() {
    return this.eventsService.getCities();
  }

  // GET EVENT DETAIL
  @Get(':id')
  getEventDetail(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }
}

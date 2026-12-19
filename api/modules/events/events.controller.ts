import { Controller, Get, Param, Query } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  @Get()
  getEvents(
    @Query('search') search?: string,
    @Query('category') category?: string,
  ) {
    return this.eventsService.findAll(search, category);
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
import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard, Roles } from '../../auth/auth.guards';

@Controller('admin')
@UseGuards(AuthGuard)
@Roles('ADMIN')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('summary')
  getSummary() {
    return this.adminService.getDashboardSummary();
  }

  @Get('orders')
  getOrders() {
    return this.adminService.getAllOrders();
  }

  @Post('events')
  createEvent(@Body() body: any) {
    return this.adminService.createEvent(body);
  }

  @Delete('events/:id')
  deleteEvent(@Param('id') id: string) {
    return this.adminService.deleteEvent(id);
  }
}
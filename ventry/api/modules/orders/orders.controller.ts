import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { AuthGuard, OptionalAuthGuard } from '../../auth/auth.guards.js';
import { CurrentUser } from '../../auth/current-user.decorator.js';
import type { SessionPayload } from '../../lib/session-token.js';

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  @UseGuards(OptionalAuthGuard)
  create(@Body() body: CreateOrderDto, @CurrentUser() user: SessionPayload | null) {
    return this.ordersService.createOrder({
      ...body,
      userId: user?.userId,
    });
  }

  @Get('my')
  @UseGuards(AuthGuard)
  getMyOrders(@CurrentUser() user: SessionPayload) {
    return this.ordersService.getMyOrders(user.userId, user.email);
  }

  @Get()
  findByEmail(@Query('email') email: string) {
    return this.ordersService.getOrdersByEmail(email || '');
  }

  @Get(':orderCode')
  @UseGuards(AuthGuard)
  getByCode(@Param('orderCode') orderCode: string, @CurrentUser() user: SessionPayload) {
    return this.ordersService.getOrderByCode(orderCode, user);
  }

  @Patch(':id/cancel')
  @UseGuards(AuthGuard)
  cancel(@Param('id') id: string, @CurrentUser() user: SessionPayload) {
    return this.ordersService.cancelOrder(id, user);
  }
}
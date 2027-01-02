import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { DocsController } from './docs/docs.controller.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { EventsModule } from './modules/events/events.module.js';
import { OrdersModule } from './modules/orders/orders.module.js';
import { TicketsModule } from './modules/tickets/tickets.module.js';
import { AdminModule } from './modules/admin/admin.module.js';
import { HealthModule } from './modules/health/health.module.js';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    EventsModule,
    OrdersModule,
    TicketsModule,
    AdminModule,
    HealthModule,
  ],
  controllers: [DocsController],
})
export class AppModule {}
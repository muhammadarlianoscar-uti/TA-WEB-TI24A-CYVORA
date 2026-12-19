import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { DocsController } from './docs/docs.controller';
import { AuthModule } from './modules/auth/auth.module';
import { EventsModule } from './modules/events/events.module';
import { OrdersModule } from './modules/orders/orders.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { AdminModule } from './modules/admin/admin.module';
import { HealthModule } from './modules/health/health.module';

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
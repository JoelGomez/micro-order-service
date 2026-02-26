import { Module } from "@nestjs/common";

import { OrdersService } from "./application/orders.service";
import { OrdersController } from "./infrastructure/controllers/orders.controller";
import { OrdersHttpController } from "./infrastructure/controllers/orders-http.controller";
import { OrdersRepositoryImpl } from "./infrastructure/repositories/orders-repository.impl";

@Module({
  controllers: [OrdersController, OrdersHttpController],
  providers: [
    OrdersService,
    {
      provide: "IOrdersRepository",
      useClass: OrdersRepositoryImpl,
    },
  ],
  exports: [OrdersService],
})
export class OrdersModule {}

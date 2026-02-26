import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { envValidationSchema } from "./config/envs";
import { PrismaModule } from "./prisma/prisma.module";
import { NatsModule } from "./transports/nats.module";
import { OrdersModule } from "./orders/orders.module";

@Module({
  imports: [
    // --- Configuración Global ---
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),

    // --- Base de Datos (Prisma) ---
    PrismaModule,

    // --- Transporte NATS ---
    NatsModule,

    // --- Módulos de Negocio ---
    OrdersModule,
  ],
})
export class AppModule {}

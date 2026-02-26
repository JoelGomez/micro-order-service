import { NestFactory } from "@nestjs/core";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

import { AppModule } from "./app.module";
import { RpcCustomExceptionFilter } from "./orders/infrastructure/filters/rpc-exception.filter";

async function bootstrap(): Promise<void> {
  const logger = new Logger("Bootstrap");

  // 1. Crear aplicación HTTP
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // ValidationPipe global para peticiones HTTP
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 2. Conectar transporte NATS como microservicio
  const natsServers = configService
    .get<string>("NATS_SERVERS", "nats://localhost:4222")
    .split(",");

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.NATS,
    options: {
      servers: natsServers,
    },
  });

  // 3. Aplicar ExceptionFilter global para handlers NATS
  app.useGlobalFilters(new RpcCustomExceptionFilter());

  // 4. Iniciar ambos transportes
  await app.startAllMicroservices();
  const port = configService.get<number>("PORT", 3000);
  await app.listen(port);

  logger.log(`🚀 HTTP server running on port ${port}`);
  logger.log(`📡 NATS microservice connected to ${natsServers.join(", ")}`);
}

bootstrap();

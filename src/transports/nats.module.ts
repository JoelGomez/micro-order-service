import { Module, Global } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { ConfigService } from "@nestjs/config";

@Global()
@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: "NATS_SERVICE",
        useFactory: (configService: ConfigService) => ({
          transport: Transport.NATS,
          options: {
            servers: configService
              .get<string>("NATS_SERVERS", "nats://localhost:4222")
              .split(","),
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class NatsModule {}

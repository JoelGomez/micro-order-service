import { Catch, ExceptionFilter, ArgumentsHost, Logger } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";

@Catch()
export class RpcCustomExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(RpcCustomExceptionFilter.name);

  catch(exception: unknown, _host: ArgumentsHost): never {
    let message = "Internal server error";
    let status = 500;

    if (exception instanceof RpcException) {
      // Ya es una RpcException, re-lanzar tal cual
      throw exception;
    }

    if (exception instanceof Error) {
      message = exception.message;

      // Mapear mensajes conocidos a status codes
      if (message.toLowerCase().includes("not found")) {
        status = 404;
      } else if (message.toLowerCase().includes("validation")) {
        status = 400;
      }
    }

    this.logger.error(`RPC Exception: ${message}`, (exception as Error)?.stack);

    throw new RpcException({ status, message });
  }
}

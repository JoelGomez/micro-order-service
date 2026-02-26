import { Order as PrismaOrder } from "@prisma/client";
import { Order, OrderStatus } from "../../domain";
import { OrderResponseDto } from "../../application/dto";

export class OrderMapper {
  static toDomain(record: PrismaOrder): Order {
    const order = new Order();
    order.id = record.id;
    order.totalAmount = Number(record.totalAmount);
    order.totalItems = record.totalItems;
    order.status = record.status as OrderStatus;
    order.createdAt = record.createdAt;
    order.updatedAt = record.updatedAt;
    return order;
  }

  /**
   * Entidad de dominio → DTO de respuesta pública.
   */
  static toResponse(order: Order): OrderResponseDto {
    const dto = new OrderResponseDto();
    dto.id = order.id;
    dto.totalAmount = order.totalAmount;
    dto.totalItems = order.totalItems;
    dto.status = order.status;
    dto.createdAt = order.createdAt;
    dto.updatedAt = order.updatedAt;
    return dto;
  }

  /**
   * Lista de entidades de dominio → Lista de DTOs.
   */
  static toResponseList(orders: Order[]): OrderResponseDto[] {
    return orders.map((order) => OrderMapper.toResponse(order));
  }
}

import { Inject, Injectable, Logger } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";

import { IOrdersRepository, Order, OrderStatus } from "../domain";
import { OrderMapper } from "../infrastructure/mappers/order.mapper";
import { CreateOrderDto, OrderResponseDto, UpdateOrderStatusDto } from "./dto";

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @Inject("IOrdersRepository")
    private readonly ordersRepository: IOrdersRepository,

    @Inject("NATS_SERVICE")
    private readonly natsClient: ClientProxy,
  ) {}

  /**
   * Crea una nueva orden y emite el evento order.created
   */
  async createOrder(dto: CreateOrderDto): Promise<OrderResponseDto> {
    const order: Order = await this.ordersRepository.create(
      dto.totalAmount,
      dto.totalItems,
    );

    // Publicar evento de dominio — fire-and-forget
    this.natsClient.emit("order.created", OrderMapper.toResponse(order));
    this.logger.log(`Order created: ${order.id}`);

    return OrderMapper.toResponse(order);
  }

  /**
   * Retorna todas las órdenes.
   */
  async findAll(): Promise<OrderResponseDto[]> {
    const orders: Order[] = await this.ordersRepository.findAll();
    return OrderMapper.toResponseList(orders);
  }

  /**
   * Busca una orden por UUID.
   */
  async findById(id: string): Promise<OrderResponseDto> {
    const order: Order | null = await this.ordersRepository.findById(id);
    if (!order) {
      throw new Error(`Order with id "${id}" not found`);
    }
    return OrderMapper.toResponse(order);
  }

  /**
   * Actualiza el estado de una orden.
   * Si el nuevo estado es PAID, emite `order.paid`.
   */
  async updateStatus(dto: UpdateOrderStatusDto): Promise<OrderResponseDto> {
    const order: Order = await this.ordersRepository.updateStatus(
      dto.id,
      dto.status,
    );

    // Emitir evento específico cuando la orden pasa a PAID
    if (dto.status === OrderStatus.PAID) {
      this.natsClient.emit("order.paid", {
        orderId: order.id,
        status: order.status,
        paidAt: new Date().toISOString(),
      });
      this.logger.log(`Order paid: ${order.id}`);
    }

    return OrderMapper.toResponse(order);
  }
}

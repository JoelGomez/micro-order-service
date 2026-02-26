import { Controller, UsePipes, ValidationPipe } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";

import { OrdersService } from "../../application/orders.service";
import {
  CreateOrderDto,
  OrderResponseDto,
  UpdateOrderStatusDto,
} from "../../application/dto";

@Controller()
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  /**
   * Crea una nueva orden.
   * Pattern: order.create
   */
  @MessagePattern("order.create")
  async create(@Payload() dto: CreateOrderDto): Promise<OrderResponseDto> {
    return this.ordersService.createOrder(dto);
  }

  /**
   * Retorna todas las órdenes.
   * Pattern: order.findAll
   */
  @MessagePattern("order.findAll")
  async findAll(): Promise<OrderResponseDto[]> {
    return this.ordersService.findAll();
  }

  /**
   * Busca una orden por UUID.
   * Pattern: order.findById
   */
  @MessagePattern("order.findById")
  async findById(@Payload("id") id: string): Promise<OrderResponseDto> {
    return this.ordersService.findById(id);
  }

  /**
   * Actualiza el estado de una orden.
   * Pattern: order.updateStatus
   */
  @MessagePattern("order.updateStatus")
  async updateStatus(
    @Payload() dto: UpdateOrderStatusDto,
  ): Promise<OrderResponseDto> {
    return this.ordersService.updateStatus(dto);
  }
}

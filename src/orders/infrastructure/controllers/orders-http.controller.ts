import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from "@nestjs/common";

import { OrdersService } from "../../application/orders.service";
import {
  CreateOrderDto,
  OrderResponseDto,
  UpdateOrderStatusDto,
} from "../../application/dto";
import { OrderStatus } from "../../domain";

@Controller("orders")
export class OrdersHttpController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() dto: CreateOrderDto): Promise<OrderResponseDto> {
    return this.ordersService.createOrder(dto);
  }

  @Get()
  async findAll(): Promise<OrderResponseDto[]> {
    return this.ordersService.findAll();
  }

  @Get(":id")
  async findById(
    @Param("id", ParseUUIDPipe) id: string,
  ): Promise<OrderResponseDto> {
    return this.ordersService.findById(id);
  }

  @Patch(":id/status")
  async updateStatus(
    @Param("id", ParseUUIDPipe) id: string,
    @Body("status") status: OrderStatus,
  ): Promise<OrderResponseDto> {
    const dto = new UpdateOrderStatusDto();
    dto.id = id;
    dto.status = status;
    return this.ordersService.updateStatus(dto);
  }
}

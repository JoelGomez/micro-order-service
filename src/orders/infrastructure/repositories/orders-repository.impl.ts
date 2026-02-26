import { Injectable } from "@nestjs/common";
import { Order as PrismaOrder } from "@prisma/client";

import { PrismaService } from "../../../prisma/prisma.service";
import { Order, OrderStatus, IOrdersRepository } from "../../domain";
import { OrderMapper } from "../mappers/order.mapper";

@Injectable()
export class OrdersRepositoryImpl implements IOrdersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(totalAmount: number, totalItems: number): Promise<Order> {
    const record: PrismaOrder = await this.prisma.order.create({
      data: {
        totalAmount,
        totalItems,
        status: "PENDING",
      },
    });
    return OrderMapper.toDomain(record);
  }

  async findAll(): Promise<Order[]> {
    const records: PrismaOrder[] = await this.prisma.order.findMany({
      orderBy: { createdAt: "desc" },
    });
    return records.map(OrderMapper.toDomain);
  }

  async findById(id: string): Promise<Order | null> {
    const record: PrismaOrder | null = await this.prisma.order.findUnique({
      where: { id },
    });
    return record ? OrderMapper.toDomain(record) : null;
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const existing = await this.prisma.order.findUnique({ where: { id } });
    if (!existing) {
      throw new Error(`Order with id "${id}" not found`);
    }

    const record: PrismaOrder = await this.prisma.order.update({
      where: { id },
      data: { status },
    });
    return OrderMapper.toDomain(record);
  }
}

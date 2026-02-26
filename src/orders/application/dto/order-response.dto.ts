import { OrderStatus } from "../../domain";

export class OrderResponseDto {
  id!: string;
  totalAmount!: number;
  totalItems!: number;
  status!: OrderStatus;
  createdAt!: Date;
  updatedAt!: Date;
}

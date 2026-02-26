import { OrderStatus } from "./order-status.enum";

export class Order {
  id!: string;
  totalAmount!: number;
  totalItems!: number;
  status!: OrderStatus;
  createdAt!: Date;
  updatedAt!: Date;
}

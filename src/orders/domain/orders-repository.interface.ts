import { Order } from "./order.entity";
import { OrderStatus } from "./order-status.enum";

export interface IOrdersRepository {
  /** Crea y persiste una nueva orden. */
  create(totalAmount: number, totalItems: number): Promise<Order>;

  /** Retorna todas las órdenes. */
  findAll(): Promise<Order[]>;

  /** Busca una orden por su UUID; retorna null si no existe. */
  findById(id: string): Promise<Order | null>;

  /** Actualiza el status de una orden existente y la retorna. */
  updateStatus(id: string, status: OrderStatus): Promise<Order>;
}

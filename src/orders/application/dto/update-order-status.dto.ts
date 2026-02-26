import { IsEnum, IsUUID } from "class-validator";
import { OrderStatus } from "../../domain";

export class UpdateOrderStatusDto {
  @IsUUID("4", { message: "id debe ser un UUID válido" })
  id!: string;

  @IsEnum(OrderStatus, {
    message: `status debe ser uno de: ${Object.values(OrderStatus).join(", ")}`,
  })
  status!: OrderStatus;
}

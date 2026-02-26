import { IsNumber, IsPositive, IsInt, Min } from "class-validator";

export class CreateOrderDto {
  @IsNumber()
  @IsPositive({ message: "totalAmount debe ser un número positivo" })
  totalAmount!: number;

  @IsInt({ message: "totalItems debe ser un número entero" })
  @Min(1, { message: "totalItems debe ser al menos 1" })
  totalItems!: number;
}

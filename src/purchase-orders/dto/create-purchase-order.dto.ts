import { IsNotEmpty, IsOptional, IsDateString, IsArray, ValidateNested, IsNumber, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePurchaseOrderItemDto {
  @IsNotEmpty()
  @IsNumber()
  productId: number;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  quantityOrdered: number;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  price: number;
}

export class CreatePurchaseOrderDto {
  @IsOptional()
  @IsNumber()
  supplierId?: number;

  @IsNotEmpty()
  @IsDateString()
  orderDate: string;

  @IsOptional()
  @IsDateString()
  deliveryDate?: string;

  @IsOptional()
  status?: string;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePurchaseOrderItemDto)
  products: CreatePurchaseOrderItemDto[];
}

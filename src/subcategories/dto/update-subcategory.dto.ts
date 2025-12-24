import { IsOptional, IsString, MaxLength, IsNumber } from 'class-validator';

export class UpdateSubcategoryDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsNumber()
  categoryId?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}

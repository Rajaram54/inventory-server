import { IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateBrandDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  brandName: string;

  @IsOptional()
  @IsString()
  description?: string;
}

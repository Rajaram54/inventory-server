import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Brand } from '../models/brand.model';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class BrandsService {
  constructor(
    @InjectModel(Brand)
    private readonly brandModel: typeof Brand,
  ) {}

  async create(createBrandDto: CreateBrandDto): Promise<Brand> {
    return this.brandModel.create(createBrandDto);
  }

  async findAll(paginationDto: PaginationDto): Promise<{
    data: Brand[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = paginationDto;
    const offset = (page - 1) * limit;

    const { count, rows } = await this.brandModel.findAndCountAll({
      limit,
      offset,
      order: [['created_at', 'DESC']],
    });

    return {
      data: rows,
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };
  }

  async findAllWithoutPagination(): Promise<Brand[]> {
    return this.brandModel.findAll({
      order: [['created_at', 'DESC']],
    });
  }

  async findOne(id: number): Promise<Brand> {
    const brand = await this.brandModel.findByPk(id);
    if (!brand) {
      throw new NotFoundException(`Brand with ID ${id} not found`);
    }
    return brand;
  }

  async update(id: number, updateBrandDto: UpdateBrandDto): Promise<Brand> {
    const brand = await this.findOne(id);
    return brand.update(updateBrandDto);
  }

  async remove(id: number): Promise<void> {
    const brand = await this.findOne(id);
    await brand.destroy();
  }
}

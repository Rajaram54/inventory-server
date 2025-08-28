import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Warehouse } from '../models/warehouse.model';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class WarehousesService {
  constructor(
    @InjectModel(Warehouse)
    private readonly warehouseModel: typeof Warehouse,
  ) {}

  async create(createWarehouseDto: CreateWarehouseDto): Promise<Warehouse> {
    return await this.warehouseModel.create(createWarehouseDto);
  }

  async findAll(paginationDto: PaginationDto): Promise<{
    data: Warehouse[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = paginationDto;
    const offset = (page - 1) * limit;

    const { count, rows } = await this.warehouseModel.findAndCountAll({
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

  async findOne(id: number): Promise<Warehouse> {
    const warehouse = await this.warehouseModel.findByPk(id);
    if (!warehouse) {
      throw new NotFoundException(`Warehouse with ID ${id} not found`);
    }
    return warehouse;
  }

  async update(id: number, updateWarehouseDto: UpdateWarehouseDto): Promise<Warehouse> {
    const warehouse = await this.findOne(id);
    await warehouse.update(updateWarehouseDto);
    return warehouse;
  }

  async remove(id: number): Promise<void> {
    const warehouse = await this.findOne(id);
    await warehouse.destroy();
  }
}

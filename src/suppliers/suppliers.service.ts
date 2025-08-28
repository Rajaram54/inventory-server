import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Supplier } from '../models/supplier.model';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectModel(Supplier)
    private readonly supplierModel: typeof Supplier,
  ) {}

  async create(createSupplierDto: CreateSupplierDto): Promise<Supplier> {
    return await this.supplierModel.create(createSupplierDto);
  }

  async findAll(paginationDto: PaginationDto): Promise<{
    data: Supplier[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = paginationDto;
    const offset = (page - 1) * limit;

    const { count, rows } = await this.supplierModel.findAndCountAll({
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

  async findAllWithoutPagination(): Promise<Supplier[]> {
    return await this.supplierModel.findAll({
      order: [['created_at', 'DESC']],
    });
  }

  async findOne(id: number): Promise<Supplier> {
    const supplier = await this.supplierModel.findByPk(id);
    if (!supplier) {
      throw new NotFoundException(`Supplier with ID ${id} not found`);
    }
    return supplier;
  }

  async update(id: number, updateSupplierDto: UpdateSupplierDto): Promise<Supplier> {
    const supplier = await this.findOne(id);
    await supplier.update(updateSupplierDto);
    return supplier;
  }

  async remove(id: number): Promise<void> {
    const supplier = await this.findOne(id);
    await supplier.destroy();
  }
}

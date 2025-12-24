import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Product } from '../models/product.model';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product)
    private readonly productModel: typeof Product,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return await this.productModel.create(createProductDto);
  }

  async findAll(paginationDto: PaginationDto): Promise<{
    data: Product[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = paginationDto;
    const offset = (page - 1) * limit;

    const { count, rows } = await this.productModel.findAndCountAll({
      limit,
      offset,
      order: [['created_at', 'DESC']],
      include: [
        { association: 'category', attributes: ['categoryId', 'category_name'] },
        { association: 'brand', attributes: ['brandId', 'brand_name'] },
        { association: 'supplier', attributes: ['supplierId', 'name'] },
      ],
    });

    return {
      data: rows,
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productModel.findByPk(id, {
      include: [
        { association: 'category', attributes: ['categoryId', 'categoryName'] },
        { association: 'brand', attributes: ['brandId', 'brandName'] },
        { association: 'supplier', attributes: ['supplierId', 'name'] },
      ],
    });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    await product.update(updateProductDto);
    return product;
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await product.destroy();
  }

  async autocomplete(query: string): Promise<Product[]> {
    return await this.productModel.findAll({
      where: {
        name: {
          [Op.iLike]: `%${query}%`,
        },
      },
      attributes: ['productId', 'name', 'description'],
      limit: 10,
    });
  }
}

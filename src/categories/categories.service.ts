import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Category } from '../models/category.model';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { UniqueConstraintError } from 'sequelize';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category)
    private readonly categoryModel: typeof Category,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    try {
      return await this.categoryModel.create(createCategoryDto);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('Category name already exists');
      }
      throw error;
    }
  }

  async findAll(paginationDto: PaginationDto): Promise<{
    data: Category[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = paginationDto;
    const offset = (page - 1) * limit;

    const { count, rows } = await this.categoryModel.findAndCountAll({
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

  async findAllWithoutPagination(): Promise<Category[]> {
    return this.categoryModel.findAll({
      order: [['created_at', 'DESC']],
    });
  }

  async findOne(category_id: number): Promise<Category> {
    const category = await this.categoryModel.findByPk(category_id);
    if (!category) {
      throw new NotFoundException(`Category with ID ${category_id} not found`);
    }
    return category;
  }

  async update(category_id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(category_id);
    try {
      return await category.update(updateCategoryDto);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('Category name already exists');
      }
      throw error;
    }
  }

  async remove(category_id: number): Promise<void> {
    const category = await this.findOne(category_id);
    await category.destroy();
  }
}

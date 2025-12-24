import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Subcategory } from '../models/subcategory.model';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class SubcategoriesService {
  constructor(
    @InjectModel(Subcategory)
    private readonly subcategoryModel: typeof Subcategory,
  ) {}

  async create(createSubcategoryDto: CreateSubcategoryDto): Promise<Subcategory> {
    return await this.subcategoryModel.create(createSubcategoryDto);
  }

  async findAll(paginationDto: PaginationDto): Promise<{
    data: Subcategory[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = paginationDto;
    const offset = (page - 1) * limit;

    const { count, rows } = await this.subcategoryModel.findAndCountAll({
      limit,
      offset,
      order: [['created_at', 'DESC']],
      include: [
        { association: 'category', attributes: ['categoryId', 'category_name'] },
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

  async findAllWithoutPagination(categoryId?: number): Promise<Subcategory[]> {
    const whereClause: any = {};
    if (categoryId !== undefined) {
      whereClause.categoryId = categoryId;
    }

    return this.subcategoryModel.findAll({
      where: whereClause,
      order: [['created_at', 'DESC']],
      include: [
        { association: 'category', attributes: ['categoryId', 'category_name'] },
      ],
    });
  }

  async findOne(subCategoryId: number): Promise<Subcategory> {
    const subcategory = await this.subcategoryModel.findByPk(subCategoryId, {
      include: [
        { association: 'category', attributes: ['categoryId', 'category_name'] },
      ],
    });
    if (!subcategory) {
      throw new NotFoundException(`Subcategory with ID ${subCategoryId} not found`);
    }
    return subcategory;
  }

  async update(subCategoryId: number, updateSubcategoryDto: UpdateSubcategoryDto): Promise<Subcategory> {
    const subcategory = await this.findOne(subCategoryId);
    return await subcategory.update(updateSubcategoryDto);
  }

  async remove(subCategoryId: number): Promise<void> {
    const subcategory = await this.findOne(subCategoryId);
    await subcategory.destroy();
  }
}

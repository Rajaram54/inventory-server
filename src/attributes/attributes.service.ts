import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Attribute } from '../models/attribute.model';
import { CreateAttributeDto } from './dto/create-attribute.dto';
import { UpdateAttributeDto } from './dto/update-attribute.dto';

@Injectable()
export class AttributesService {
  constructor(
    @InjectModel(Attribute)
    private attributeModel: typeof Attribute,
  ) {}

  async create(createAttributeDto: CreateAttributeDto): Promise<Attribute> {
    return this.attributeModel.create(createAttributeDto);
  }

  async findAll(): Promise<Attribute[]> {
    return this.attributeModel.findAll();
  }

  async findOne(id: number): Promise<Attribute> {
    return this.attributeModel.findByPk(id);
  }

  async update(id: number, updateAttributeDto: UpdateAttributeDto): Promise<Attribute> {
    const attribute = await this.findOne(id);
    if (attribute) {
      return attribute.update(updateAttributeDto);
    }
    return null;
  }

  async remove(id: number): Promise<void> {
    const attribute = await this.findOne(id);
    if (attribute) {
      await attribute.destroy();
    }
  }
}

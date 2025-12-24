import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Inventory } from '../models/inventory.model';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(Inventory)
    private readonly inventoryModel: typeof Inventory,
  ) {}

  async findByProductAndWarehouse(productId: number, warehouseId?: number): Promise<Inventory[]> {
    const whereClause: any = {
      productId,
    };

    if (warehouseId !== undefined) {
      whereClause.warehouseId = warehouseId;
    }

    return await this.inventoryModel.findAll({
      where: whereClause,
      include: [
        { association: 'product', attributes: ['productId', 'name', 'sku'] },
        { association: 'warehouse', attributes: ['warehouseId', 'name', 'location'] },
      ],
      order: [['created_at', 'DESC']],
    });
  }
}

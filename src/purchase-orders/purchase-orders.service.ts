import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Transaction } from 'sequelize';
import { PurchaseOrder } from '../models/purchase-order.model';
import { PurchaseOrderItem } from '../models/purchase-order-item.model';
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';

@Injectable()
export class PurchaseOrdersService {
  constructor(
    @InjectModel(PurchaseOrder)
    private readonly purchaseOrderModel: typeof PurchaseOrder,
    @InjectModel(PurchaseOrderItem)
    private readonly purchaseOrderItemModel: typeof PurchaseOrderItem,
  ) {}

  async create(createPurchaseOrderDto: CreatePurchaseOrderDto): Promise<PurchaseOrder> {
    const transaction: Transaction = await this.purchaseOrderModel.sequelize.transaction();

    try {
      // Create the purchase order
      const purchaseOrder = await this.purchaseOrderModel.create(
        {
          supplierId: createPurchaseOrderDto.supplierId,
          orderDate: createPurchaseOrderDto.orderDate,
          deliveryDate: createPurchaseOrderDto.deliveryDate,
          status: createPurchaseOrderDto.status || 'pending',
        },
        { transaction }
      );

      // Create the purchase order items
      const itemsData = createPurchaseOrderDto.products.map(item => ({
        purchaseOrderId: purchaseOrder.purchaseOrderId,
        productId: item.productId,
        quantityOrdered: item.quantityOrdered,
        price: item.price,
      }));

      await this.purchaseOrderItemModel.bulkCreate(itemsData, { transaction });

      // Commit the transaction
      await transaction.commit();

      // Return the purchase order with items
      return await this.purchaseOrderModel.findByPk(purchaseOrder.purchaseOrderId, {
        include: [{ model: PurchaseOrderItem, as: 'items' }],
      });
    } catch (error) {
      // Rollback the transaction on error
      await transaction.rollback();
      throw error;
    }
  }
}

import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { PurchaseOrder } from './purchase-order.model';
import { Product } from './product.model';

@Table({
  tableName: 'purchase_order_items',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class PurchaseOrderItem extends Model<PurchaseOrderItem> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'purchase_order_item_id', type: DataType.BIGINT })
  purchaseOrderItemId: number;

  @ForeignKey(() => PurchaseOrder)
  @Column({ field: 'purchase_order_id', type: DataType.BIGINT, allowNull: false })
  purchaseOrderId: number;

  @BelongsTo(() => PurchaseOrder)
  purchaseOrder: PurchaseOrder;

  @ForeignKey(() => Product)
  @Column({ field: 'product_id', type: DataType.BIGINT, allowNull: false })
  productId: number;

  @BelongsTo(() => Product)
  product: Product;

  @Column({ field: 'quantity_ordered', type: DataType.INTEGER, allowNull: false })
  quantityOrdered: number;

  @Column({ field: 'price', type: DataType.DECIMAL(10, 2), allowNull: false })
  price: number;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

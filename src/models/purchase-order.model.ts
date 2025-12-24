import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Supplier } from './supplier.model';
import { PurchaseOrderItem } from './purchase-order-item.model';

@Table({
  tableName: 'purchase_orders',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class PurchaseOrder extends Model<PurchaseOrder> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'purchase_order_id', type: DataType.BIGINT })
  purchaseOrderId: number;

  @ForeignKey(() => Supplier)
  @Column({ field: 'supplier_id', type: DataType.BIGINT, allowNull: true })
  supplierId: number;

  @BelongsTo(() => Supplier)
  supplier: Supplier;

  @Column({ field: 'order_date', type: DataType.DATEONLY, allowNull: false })
  orderDate: string;

  @Column({ field: 'delivery_date', type: DataType.DATEONLY, allowNull: true })
  deliveryDate: string;

  @Column({ field: 'status', type: DataType.STRING(50), defaultValue: 'pending' })
  status: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;

  @HasMany(() => PurchaseOrderItem)
  items: PurchaseOrderItem[];
}

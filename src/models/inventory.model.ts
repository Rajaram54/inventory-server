import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Product } from './product.model';
import { Warehouse } from './warehouse.model';

@Table({
  tableName: 'inventory',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Inventory extends Model<Inventory> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'inventory_id', type: DataType.BIGINT })
  inventoryId: number;

  @ForeignKey(() => Product)
  @Column({ field: 'product_id', type: DataType.BIGINT, allowNull: false })
  productId: number;

  @BelongsTo(() => Product)
  product: Product;

  @ForeignKey(() => Warehouse)
  @Column({ field: 'warehouse_id', type: DataType.BIGINT, allowNull: true })
  warehouseId: number;

  @BelongsTo(() => Warehouse)
  warehouse: Warehouse;

  @Column({ field: 'quantity_available', type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  quantityAvailable: number;

  @Column({ field: 'minimum_stock_level', type: DataType.INTEGER, defaultValue: 0 })
  minimumStockLevel: number;

  @Column({ field: 'maximum_stock_level', type: DataType.INTEGER, defaultValue: 0 })
  maximumStockLevel: number;

  @Column({ field: 'reorder_point', type: DataType.INTEGER, defaultValue: 0 })
  reorderPoint: number;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

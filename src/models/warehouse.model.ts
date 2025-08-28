import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'warehouses',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Warehouse extends Model<Warehouse> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'warehouse_id', type: DataType.BIGINT })
  warehouseId: number;

  @Column({ field: 'name', type: DataType.STRING(100), allowNull: false })
  name: string;

  @Column({ field: 'location', type: DataType.TEXT, allowNull: true })
  location: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

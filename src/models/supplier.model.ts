import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'suppliers',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Supplier extends Model<Supplier> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'supplier_id', type: DataType.BIGINT })
  supplierId: number;

  @Column({ field: 'name', type: DataType.STRING(150), allowNull: false })
  name: string;

  @Column({ field: 'phone', type: DataType.STRING(20), allowNull: true })
  phone: string;

  @Column({ field: 'email', type: DataType.STRING(150), allowNull: true })
  email: string;

  @Column({ field: 'address', type: DataType.TEXT, allowNull: true })
  address: string;

  @Column({ field: 'gst_number', type: DataType.TEXT, allowNull: true })
  gstNumber: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

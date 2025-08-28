import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement } from 'sequelize-typescript';

@Table({
  tableName: 'customers',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Customer extends Model<Customer> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'customer_id', type: DataType.BIGINT })
  customer_id: number;

  @Column({ field: 'name', type: DataType.STRING(150), allowNull: false })
  name: string;

  @Column({ field: 'phone', type: DataType.STRING(20), allowNull: true })
  phone: string;

  @Column({ field: 'email', type: DataType.STRING(150), allowNull: true })
  email: string;

  @Column({ field: 'address', type: DataType.TEXT, allowNull: true })
  address: string;

  @Column({ field: 'created_at' })
  created_at: Date;

  @Column({ field: 'updated_at' })
  updated_at: Date;
}

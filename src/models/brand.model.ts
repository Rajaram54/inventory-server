import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'brands',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Brand extends Model<Brand> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'brand_id', type: DataType.BIGINT })
  brandId: number;

  @Column({ field: 'brand_name', type: DataType.STRING(100), allowNull: false })
  brandName: string;

  @Column({ field: 'description', type: DataType.TEXT, allowNull: true })
  description: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

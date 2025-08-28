import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'categories',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Category extends Model<Category> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'category_id', type: DataType.BIGINT })
  categoryId: number;

  @Column({ field: 'category_name', type: DataType.STRING(100), allowNull: false, unique: true })
  category_name: string;

  @Column({ field: 'description', type: DataType.TEXT, allowNull: true })
  description: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

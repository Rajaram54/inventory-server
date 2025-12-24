import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Category } from './category.model';

@Table({
  tableName: 'sub_categories',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Subcategory extends Model<Subcategory> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'sub_category_id', type: DataType.BIGINT })
  subCategoryId: number;

  @Column({ field: 'name', type: DataType.STRING(100), allowNull: false })
  name: string;

  @ForeignKey(() => Category)
  @Column({ field: 'category_id', type: DataType.BIGINT, allowNull: true })
  categoryId: number;

  @BelongsTo(() => Category)
  category: Category;

  @Column({ field: 'description', type: DataType.STRING(255), allowNull: true })
  description: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Category } from './category.model';
import { Subcategory } from './subcategory.model';
import { Brand } from './brand.model';
import { Supplier } from './supplier.model';

@Table({
  tableName: 'products',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Product extends Model<Product> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'product_id', type: DataType.BIGINT })
  productId: number;

  @Column({ field: 'name', type: DataType.STRING(150), allowNull: false })
  name: string;

  @ForeignKey(() => Category)
  @Column({ field: 'category_id', type: DataType.BIGINT, allowNull: true })
  categoryId: number;

  @BelongsTo(() => Category)
  category: Category;

  @ForeignKey(() => Subcategory)
  @Column({ field: 'sub_category_id', type: DataType.BIGINT, allowNull: true })
  subCategoryId: number;

  @BelongsTo(() => Subcategory)
  subCategory: Subcategory;

  @ForeignKey(() => Brand)
  @Column({ field: 'brand_id', type: DataType.BIGINT, allowNull: true })
  brandId: number;

  @BelongsTo(() => Brand)
  brand: Brand;

  @ForeignKey(() => Supplier)
  @Column({ field: 'supplier_id', type: DataType.BIGINT, allowNull: true })
  supplierId: number;

  @BelongsTo(() => Supplier)
  supplier: Supplier;

  @Column({ field: 'description', type: DataType.TEXT, allowNull: true })
  description: string;

  @Column({ field: 'price', type: DataType.DECIMAL(10, 2), allowNull: false })
  price: number;

  @Column({ field: 'sku', type: DataType.STRING(50), allowNull: true, unique: true })
  sku: string;

  @Column({ field: 'barcode', type: DataType.STRING(50), allowNull: true, unique: true })
  barcode: string;

  @Column({ field: 'reorder_point', type: DataType.DECIMAL(10, 2), allowNull: true })
  reorderPoint: number;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

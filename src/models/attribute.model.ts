import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'attributes',
  schema: 'inventory',
  timestamps: false,
})
export class Attribute extends Model<Attribute> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id', type: DataType.BIGINT })
  id: number;

  @Column({ field: 'name', type: DataType.STRING(100), allowNull: false })
  name: string;

  @Column({ field: 'code', type: DataType.STRING(50), allowNull: false, unique: true })
  code: string;

  @Column({ field: 'data_type', type: DataType.ENUM('number', 'text', 'boolean'), allowNull: false })
  dataType: string;

  @Column({ field: 'unit_type', type: DataType.STRING(20), allowNull: true })
  unitType: string;

  @Column({ field: 'is_multi_value', type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  isMultiValue: boolean;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;
}

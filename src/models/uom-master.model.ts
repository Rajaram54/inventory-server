import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'uom_master',
  schema: 'inventory',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class UomMaster extends Model<UomMaster> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'uom_id', type: DataType.BIGINT })
  uomId: number;

  @Column({ field: 'uom_code', type: DataType.STRING(20), allowNull: false, unique: true })
  uomCode: string;

  @Column({ field: 'uom_name', type: DataType.STRING(100), allowNull: false })
  uomName: string;

  @Column({ field: 'description', type: DataType.TEXT, allowNull: true })
  description: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}

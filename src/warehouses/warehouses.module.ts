import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { WarehousesService } from './warehouses.service';
import { WarehousesController } from './warehouses.controller';
import { Warehouse } from '../models/warehouse.model';

@Module({
  imports: [SequelizeModule.forFeature([Warehouse])],
  controllers: [WarehousesController],
  providers: [WarehousesService],
})
export class WarehousesModule {}

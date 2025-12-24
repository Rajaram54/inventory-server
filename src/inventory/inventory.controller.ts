import { Controller, Get, Query, ParseIntPipe } from '@nestjs/common';
import { InventoryService } from './inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  findByProductAndWarehouse(
    @Query('productId', ParseIntPipe) productId: number,
    @Query('warehouseId') warehouseId?: string,
  ) {
    const warehouseIdNumber = warehouseId ? parseInt(warehouseId, 10) : undefined;
    return this.inventoryService.findByProductAndWarehouse(productId, warehouseIdNumber);
  }
}

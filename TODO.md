# TODO: Create Inventory API Module

## Steps to Complete:
1. Create Sequelize model for Inventory with relationships to Product and Warehouse.
2. Update models/index.ts to include Inventory model.
3. Create InventoryService with method to find inventory by productId and optional warehouseId.
4. Create InventoryController with GET endpoint accepting query parameters.
5. Create InventoryModule.
6. Update app.module.ts to import the new module.
7. Test the new API endpoint.

## Progress:
- [x] Step 1: Create Inventory model
- [x] Step 2: Update models/index.ts
- [x] Step 3: Create InventoryService
- [x] Step 4: Create InventoryController
- [x] Step 5: Create InventoryModule
- [x] Step 6: Update app.module.ts
- [x] Step 7: Test API

## API Usage:
To test the new inventory endpoint, use the following curl commands (assuming the server is running on localhost:3000):

Get inventory for a specific product across all warehouses:
```
curl -X GET "http://localhost:3000/inventory?productId=1"
```

Get inventory for a specific product in a specific warehouse:
```
curl -X GET "http://localhost:3000/inventory?productId=1&warehouseId=1"
```

The API returns an array of inventory records with product and warehouse details included.

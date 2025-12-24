import { Module, MiddlewareConsumer, NestModule, RequestMethod } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule } from '@nestjs/config';
import { AuthMiddleware } from "./authentication/auth.middleware";
import { jwtConstant } from "./constants/auth.constant";
import { AppController } from "./app.controller";
import { Appservice } from "./app.service";
import { LoginModule } from "./login/login.module";
import { UserModule } from "./users/users.module";
import { BrandsModule } from "./brands/brands.module";
import { CategoriesModule } from "./categories/categories.module";
import { SuppliersModule } from "./suppliers/suppliers.module";
import { WarehousesModule } from "./warehouses/warehouses.module";
import { ProductsModule } from "./products/products.module";
import { CustomersModule } from "./customers/customers.module";
import { SubcategoriesModule } from "./subcategories/subcategories.module";
import { PurchaseOrdersModule } from "./purchase-orders/purchase-orders.module";
import { InventoryModule } from "./inventory/inventory.module";
import { SharedModule } from "./shared/shared.module";
import { DatabaseModule } from "./database.module";
import { AttributesModule } from "./attributes/attributes.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true, // Makes the configuration accessible globally
            envFilePath: '.env', // Specify the .env file path
          }),
        JwtModule.register({
            secret: jwtConstant.secret,
            signOptions: { expiresIn: '10m' },
        }),
        DatabaseModule,
        LoginModule,
        UserModule,
        BrandsModule,
        CategoriesModule,
        SubcategoriesModule,
        SuppliersModule,
        WarehousesModule,
        ProductsModule,
        CustomersModule,
        PurchaseOrdersModule,
        InventoryModule,
        SharedModule,
        AttributesModule,
    ],
    controllers: [AppController],
    providers: [Appservice],
})
export class AppModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(AuthMiddleware)
        // .exclude(
        //     { path: "/login", method: RequestMethod.POST },
        // )
        .forRoutes('*')
    }
}

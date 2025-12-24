import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { SharedService } from './shared.service';
import { SharedController } from './shared.controller';
import { UomMaster } from '../models/uom-master.model';

@Module({
  imports: [SequelizeModule.forFeature([UomMaster])],
  controllers: [SharedController],
  providers: [SharedService],
})
export class SharedModule {}

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UomMaster } from '../models/uom-master.model';

@Injectable()
export class SharedService {
  constructor(
    @InjectModel(UomMaster)
    private readonly uomMasterModel: typeof UomMaster,
  ) {}

  async findAllUom(): Promise<UomMaster[]> {
    return await this.uomMasterModel.findAll({
      order: [['created_at', 'DESC']],
    });
  }
}

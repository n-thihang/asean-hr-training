import { CityEntity, DistrictEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as fs from 'fs';

export class CreateDistrictVietNam1721009631450 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const file = fs.readFileSync('./src/database/files/vn-data.json');
    const parsedData = JSON.parse(file.toString());
    if (parsedData) {
      const preData = [];
      parsedData.forEach((data) => {
        if (data.District) {
          data.District.forEach((e) => {
            preData.push({
              cityCode: data.Code,
              areaCode: data.AdministrativeRegionId,
              name: e.Name,
            });
          });
        }
      });

      const entities = await Promise.all(
        preData.map(async (e) => {
          return new DistrictEntity({
            name: e.name,
            city: await dataSource.manager.findOne(CityEntity, {
              where: {
                code: e.cityCode,
                state: {
                  areaCode: e.areaCode,
                },
              },
            }),
          });
        }),
      );

      await dataSource.manager.save(entities);
    } else {
      throw new Error('Not Found County');
    }
  }
}

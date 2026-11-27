import { CityEntity } from '@infrastructure/entities/city.entity';
import { DistrictEntity } from '@infrastructure/entities/district.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as fs from 'fs';
export class CreateDistrictMalaysia1721207367750 implements Seeder {
  track = true;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const data = fs.readFileSync('./src/database/files/my-district.json');
    const parsedData = JSON.parse(data.toString());
    const entities = await Promise.all(
      parsedData.map(async (e) => {
        return new DistrictEntity({
          name: e.districtName,
          city: await dataSource.manager.findOne(CityEntity, {
            where: {
              code: e.provinceCode,
              state: {
                country: {
                  initials: 'MY',
                },
              },
            },
          }),
        });
      }),
    );
    //Creating districts
    await dataSource.manager.save(entities);
  }
}

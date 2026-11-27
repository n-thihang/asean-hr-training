import { CityEntity, DistrictEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as fs from 'fs';
export class CreateDistrictThailand1721010739332 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const data = fs.readFileSync('./src/database/files/tl-district.json');
    const parsedData = JSON.parse(data.toString());
    const entities = await Promise.all(
      parsedData.map(async (e) => {
        return new DistrictEntity({
          name: e.districtNameEn,
          city: await dataSource.manager.findOne(CityEntity, {
            where: {
              code: e.provinceCode,
              state: {
                country: {
                  initials: 'TH',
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

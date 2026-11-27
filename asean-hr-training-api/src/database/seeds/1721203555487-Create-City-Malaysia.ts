import { CityEntity, StateEntity } from '@infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as fs from 'fs';

export class CreateCityMalaysia1721203496675 implements Seeder {
  track = true;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const data = fs.readFileSync('./src/database/files/my-city.json');
    const parsedData = JSON.parse(data.toString());
    if (parsedData) {
      const entities = await Promise.all(
        parsedData.map(async (province) => {
          return new CityEntity({
            name: province.provinceName,
            code: province.provinceCode,
            initials: province.provinceName.toLowerCase().replace(/ /g, '-'),
            state: await dataSource.manager.findOne(StateEntity, {
              where: {
                areaCode: province.GeographyId,
                country: {
                  initials: 'MY',
                },
              },
            }),
          });
        }),
      );
      //Creating cities
      await dataSource.manager.save(entities);
    }
  }
}

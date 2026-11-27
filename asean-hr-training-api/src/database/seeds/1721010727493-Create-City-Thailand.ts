import { CityEntity, StateEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as fs from 'fs';
export class CreateCityThailand1721010727493 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const data = fs.readFileSync('./src/database/files/tl-city.json');
    const parsedData = JSON.parse(data.toString());
    if (parsedData) {
      const entities = await Promise.all(
        parsedData.map(async (e) => {
          return new CityEntity({
            name: e.provinceNameEn,
            code: e.provinceCode,
            initials: String(e.provinceNameEn).toLowerCase().replace(/ /g, '-'),
            state: await dataSource.manager.findOne(StateEntity, {
              where: {
                areaCode: e.GeographyId,
                country: {
                  initials: 'TH',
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

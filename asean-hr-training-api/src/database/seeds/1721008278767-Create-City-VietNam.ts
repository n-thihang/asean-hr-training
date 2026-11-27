import { CityEntity, StateEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as fs from 'fs';

export class CreateCityVietNam1721008278767 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const data = fs.readFileSync('./src/database/files/vn-data.json');
    const parsedData = JSON.parse(data.toString());
    if (parsedData) {
      const entities = await Promise.all(
        parsedData.map(async (e) => {
          const city = new CityEntity({
            code: e.Code,
            initials: String(e.CodeName).replace('_', '-'),
            name: e.Name,
            state: await dataSource.manager.findOne(StateEntity, {
              where: {
                areaCode: e.AdministrativeRegionId,
                country: {
                  initials: 'VN',
                },
              },
            }),
          });
          return city;
        }),
      );
      await dataSource.manager.save(entities);
    } else {
      throw new Error('Not Found County');
    }
  }
}

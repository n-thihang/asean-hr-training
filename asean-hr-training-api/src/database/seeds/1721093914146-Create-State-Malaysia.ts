import { CountryEntity, StateEntity } from '@infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
const states = [
  {
    name: 'West Malaysia',
    initials: 'west-malaysia',
    areaCode: '1',
  },
  {
    name: 'East Malaysia',
    initials: 'east-malaysia',
    areaCode: '2',
  },
];

export class CreateStateMalaysia1721093914146 implements Seeder {
  track = true;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const country = await dataSource.manager.findOne(CountryEntity, {
      where: {
        initials: 'MY',
      },
    });
    if (country) {
      const entities = await Promise.all(
        states.map((state) => {
          return new StateEntity({ ...state, country });
        }),
      );
      await dataSource.manager.save(entities);
    }
  }
}

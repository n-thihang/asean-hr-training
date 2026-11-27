import { CountryEntity, StateEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
const states = [
  {
    name: 'Northern Region',
    initials: 'northern',
    areaCode: '1',
  },
  {
    name: 'Central Region',
    initials: 'central',
    areaCode: '2',
  },
  {
    name: 'Northeast Region',
    initials: 'northeast',
    areaCode: '3',
  },
  {
    name: 'Western Region',
    initials: 'western',
    areaCode: '4',
  },
  {
    name: 'Eastern Region',
    initials: 'eastern',
    areaCode: '5',
  },
  {
    name: 'Southern Region',
    initials: 'southern',
    areaCode: '6',
  },
];
export class CreateStateThailand1721091580052 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const country = await dataSource.manager.findOne(CountryEntity, {
      where: {
        initials: 'TH',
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

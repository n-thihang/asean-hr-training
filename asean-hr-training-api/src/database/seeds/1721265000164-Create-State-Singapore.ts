import { CountryEntity } from '@infrastructure/entities/country.entity';
import { StateEntity } from '@infrastructure/entities/state.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

const states = [
  { name: 'Core Central Region', areaCode: 'CCR', initials: 'core-central-region' },
  { name: 'Rest of Central Region', areaCode: 'RCR', initials: 'rest-of-central-region' },
  { name: 'Outside Central Region', areaCode: 'OCR', initials: 'outside-central-region' },
];

export class CreateStateSingapore1721265000164 implements Seeder {
  track = true;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const country = await dataSource.manager.findOne(CountryEntity, {
      where: {
        initials: 'SG',
      },
    });
    if (country) {
      const entities = states.map((state) => {
        return new StateEntity({ ...state, country });
      });
      await dataSource.manager.save(entities);
    }
  }
}

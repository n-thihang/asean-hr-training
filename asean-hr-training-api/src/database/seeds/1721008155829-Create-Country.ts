import { CountryEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

const countries = [
  { name: 'Thailand', initials: 'TH' },
  { name: 'Vietnam', initials: 'VN' },
  { name: 'Malaysia', initials: 'MY' },
  { name: 'Singapore', initials: 'SG' },
  { name: 'Philippines', initials: 'PH' },
];

export class CreateCountry1721008155829 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    // Creating countries
    const entities = await Promise.all(
      countries.map(async (u) => {
        const country = new CountryEntity({ ...u });
        return country;
      }),
    );
    await dataSource.manager.save(entities);
  }
}

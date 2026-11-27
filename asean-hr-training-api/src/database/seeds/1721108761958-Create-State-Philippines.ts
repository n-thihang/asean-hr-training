import { CountryEntity, StateEntity } from '@infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
const states = [
  { name: 'Region X', areaCode: '10', initials: 'region-x' },
  { name: 'Region XI', areaCode: '11', initials: 'region-xi' },
  { name: 'Region XII', areaCode: '12', initials: 'region-xii' },
  { name: 'Region XIII', areaCode: '13', initials: 'region-xiii' },
  { name: 'Region I', areaCode: '01', initials: 'region-i' },
  { name: 'Region II', areaCode: '02', initials: 'region-ii' },
  { name: 'Region III', areaCode: '03', initials: 'region-iii' },
  { name: 'Region IV-A', areaCode: '4A', initials: 'region-iv-a' },
  { name: 'Region IV-B', areaCode: '4B', initials: 'region-iv-b' },
  { name: 'Region V', areaCode: '05', initials: 'region-v' },
  { name: 'Region VI', areaCode: '06', initials: 'region-vi' },
  { name: 'Region VII', areaCode: '07', initials: 'region-vii' },
  { name: 'Region VIII', areaCode: '08', initials: 'region-viii' },
  { name: 'Region IX', areaCode: '09', initials: 'region-ix' },
  { name: 'Barmm', areaCode: 'BARMM', initials: 'barmm' },
  { name: 'Car', areaCode: 'CAR', initials: 'car' },
  { name: 'Ncr', areaCode: 'NCR', initials: 'ncr' },
];
export class CreateStatePhilippines1721104366404 implements Seeder {
  track = true;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const country = await dataSource.manager.findOne(CountryEntity, {
      where: {
        initials: 'PH',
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

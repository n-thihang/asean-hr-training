import { CountryEntity, StateEntity } from 'src/infrastructure/entities';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

const states = [
  {
    name: 'Đông Bắc Bộ',
    initials: 'dong-bac-bo',
    areaCode: '1',
  },
  {
    name: 'Tây Bắc Bộ',
    initials: 'tay-bac-bo',
    areaCode: '2',
  },
  {
    name: 'Đồng bằng sông Hồng',
    initials: 'dong-bang-song-hong',
    areaCode: '3',
  },
  {
    name: 'Bắc Trung Bộ',
    initials: 'bac-trung-bo',
    areaCode: '4',
  },
  {
    name: 'Duyên hải Nam Trung Bộ',
    initials: 'duyen-hai-nam-trung-bo',
    areaCode: '5',
  },
  {
    name: 'Tây Nguyên',
    initials: 'tay-nguyen',
    areaCode: '6',
  },
  {
    name: 'Đông Nam Bộ',
    initials: 'dong-name-bo',
    areaCode: '7',
  },
  {
    name: 'Đồng bằng sông Cửu Long',
    initials: 'dong-bang-song-cuu-long',
    areaCode: '8',
  },
];

export class CreateStateVietNam1721017384910 implements Seeder {
  track = true;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<any> {
    const country = await dataSource.manager.findOne(CountryEntity, {
      where: {
        initials: 'VN',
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

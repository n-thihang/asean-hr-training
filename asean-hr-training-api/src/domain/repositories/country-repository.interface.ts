import { CityModel, CountryModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { AdminCreateCountryDto, AdminUpdateCountryDto } from '@presentations/dtos/country';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface ICountryRepository {
  getEntityManager(): any;

  checkIsCountryExisted(options: FindOptionsWhere<CountryModel> | FindOptionsWhere<CountryModel>[]): Promise<boolean>;

  findCountryByUUID(uuid: string, options?: FindOneOptions<CountryModel>): Promise<CountryModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<CityModel>): Promise<number | null>;

  createCountry(dto: AdminCreateCountryDto): Promise<CountryModel>;

  getCountriesList(pagination: PaginationRequest): Promise<[countries: CountryModel[], totalCountries: number]>;

  updateCountry(uuid: string, dto: AdminUpdateCountryDto): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;

  fetchCountriesByIds(countryIds: number[]): Promise<Map<number, CountryModel>>;
}

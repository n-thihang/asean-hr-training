import { CountryCurrencyModel } from '@domain/model/country-currency.model';
import { CountryCurrenciesEntity } from '@infrastructure/entities';
import { CreateCountryCurrencyDto } from '@presentations/dtos/country-currency';
import { CountryCurrencyResponseDto } from '@presentations/dtos/country-currency/country-currency-response.dto';

export class CountryCurrencyMapper {
  public static toDto(entity: CountryCurrenciesEntity | CountryCurrencyModel): CountryCurrencyResponseDto {
    const dto = new CountryCurrencyResponseDto();
    dto.id = entity.id;
    dto.uuid = entity.uuid;
    dto.countryId = entity.countryId;
    dto.currencyId = entity.currencyId;

    return dto;
  }
  public static toCreate(dto: CreateCountryCurrencyDto): CountryCurrenciesEntity {
    const entity = new CountryCurrenciesEntity();
    entity.countryId = dto.countryId;
    entity.currencyId = dto.currencyId;
    entity.createdBy = dto.createdBy;
    entity.updatedBy = dto.updatedBy;
    return entity;
  }

  public static toModel(entity: CountryCurrenciesEntity): CountryCurrencyModel {
    const model = new CountryCurrencyModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.countryId = entity.countryId;
    model.currencyId = entity.currencyId;
    return model;
  }
}

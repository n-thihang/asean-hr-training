import { CreateCurrencyDto } from '@presentations/dtos/currency';
import { CurrencyEntity } from '@infrastructure/entities/currency.entity';
import { CurrencyModel } from '@domain/model/currency.model';
import { CurrencyResponseDto } from '@presentations/dtos/currency/currency-response.dto';

export class CurrencyMapper {
  public static toDto(entity: CurrencyEntity | CurrencyModel): CurrencyResponseDto {
    const dto = new CurrencyResponseDto();
    dto.id = entity.uuid;
    dto.currency = entity.currency;
    dto.initials = entity.initials;
    return dto;
  }
  public static toCreate(dto: CreateCurrencyDto): CurrencyEntity {
    const entity = new CurrencyEntity();
    entity.currency = dto.currency;
    entity.initials = dto.initials;
    entity.createdBy = dto.createdBy;
    entity.updatedBy = dto.updatedBy;
    return entity;
  }

  public static toModel(entity: CurrencyEntity): CurrencyModel {
    const model = new CurrencyModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.currency = entity.currency;
    model.initials = entity.initials;
    return model;
  }
}

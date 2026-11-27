import { CompanyEntity } from '@infrastructure/entities';
import { CompanyResponseDto } from '@presentations/dtos/company/company-response.dto';
import { CompanyModel } from '@domain/model/company.model';
import { CreateCompanyRequestDto } from '@presentations/dtos/company/create-company-request.dto';
import { FormatHelper } from '@presentations/helper';
export class CompanyMapper {
  public static toDto(entity: CompanyEntity | CompanyModel): CompanyResponseDto {
    const dto = new CompanyResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.taxCode = entity.taxCode;
    dto.faxCode = entity.faxCode;
    dto.email = entity.email;
    dto.website = entity.website;
    dto.phone = entity.phone;
    dto.establishedDate = FormatHelper.formatDate(entity.establishedDate);
    dto.operationDate = FormatHelper.formatDate(entity.operationDate);
    dto.summary = entity.summary;
    dto.description = entity.description;
    dto.numPeople = entity.numPeople;
    dto.logo = entity.logo;
    dto.address = entity.address;
    dto.country = entity.country?.name;
    dto.state = entity.state?.name;
    dto.city = entity.city?.name;
    dto.district = entity.district?.name;
    return dto;
  }

  public static toModel(entity: CompanyEntity): CompanyModel {
    const model = new CompanyModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;
    model.taxCode = entity.taxCode;
    model.faxCode = entity.faxCode;
    model.email = entity.email;
    model.website = entity.website;
    model.phone = entity.phone;
    model.establishedDate = entity.establishedDate;
    model.operationDate = entity.operationDate;
    model.summary = entity.summary;
    model.description = entity.description;
    model.numPeople = entity.numPeople;
    model.logo = entity.logo;
    model.address = entity.address;
    model.countryId = entity.countryId;
    model.stateId = entity.stateId;
    model.cityId = entity.cityId;
    model.districtId = entity.districtId;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }

  public static toCreate(dto: CreateCompanyRequestDto): CompanyEntity {
    const entity = new CompanyEntity();
    entity.name = dto.name;
    entity.taxCode = dto.taxCode;
    entity.faxCode = dto.faxCode;
    entity.email = dto.email;
    entity.website = dto.website;
    entity.phone = dto.phone;
    entity.establishedDate = new Date(dto.establishedDate);
    entity.operationDate = new Date(dto.operationDate);
    entity.summary = dto.summary;
    entity.description = dto.description;
    entity.numPeople = dto.numPeople;
    entity.logo = dto.logo;
    entity.address = dto.address;
    return entity;
  }
}

import { BranchModel } from '@domain/model';
import { BranchEntity } from '@infrastructure/entities';
import { CreateBranchDto } from '@presentations/dtos/branch';
import { UserAccountMapper } from './user-account.mapper';
import { BranchResponseDto } from '@presentations/dtos/branch/branch-response.dto';
import { CityMapper } from '@infrastructure/mapper/city.mapper';
import { DistrictMapper } from '@infrastructure/mapper/district.mapper';
import { CompanyMapper } from '@infrastructure/mapper/company.mapper';
import { StateMapper } from '@infrastructure/mapper/state.mapper';
import { CountryMapper } from './country.mapper';

export class BranchMapper {
  public static toDto(entity: BranchEntity | BranchModel): BranchResponseDto {
    const dto = new BranchResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.isPrimary = entity.isPrimary;
    dto.phone = entity.phone;
    dto.email = entity.email;
    dto.address = entity.address;
    dto.country = entity?.country ? CountryMapper.toDto(entity.country) : null;
    dto.state = entity?.state ? StateMapper.toDto(entity.state) : null;
    dto.city = entity?.city ? CityMapper.toDto(entity.city) : null;
    dto.district = entity?.district ? DistrictMapper.toDto(entity.district) : null;
    dto.company = entity?.company ? CompanyMapper.toDto(entity.company) : null;

    return dto;
  }

  public static toCreate(dto: CreateBranchDto): BranchEntity {
    const entity = new BranchEntity();
    entity.name = dto.name;
    entity.isPrimary = dto.isPrimary;
    entity.phone = dto.phone;
    entity.email = dto.email;
    entity.address = dto.address;

    return entity;
  }

  public static toModel(entity: BranchEntity): BranchModel {
    const model = new BranchModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;
    model.isPrimary = entity.isPrimary;
    model.phone = entity.phone;
    model.email = entity.email;
    model.address = entity.address;

    model.countryId = entity.countryId;
    model.country = entity?.country ? CountryMapper.toModel(entity.country) : null;

    model.stateId = entity.stateId;
    model.state = entity?.state ? StateMapper.toModel(entity.state) : null;

    model.cityId = entity.cityId;
    model.city = entity?.city ? CityMapper.toModel(entity.city) : null;

    model.districtId = entity.districtId;
    model.district = entity?.district ? DistrictMapper.toModel(entity.district) : null;

    model.companyId = entity.companyId;
    model.company = entity?.company ? CompanyMapper.toModel(entity.company) : null;

    model.createdBy = entity.createdBy;
    model.createdByUser = entity?.createdByUser ? UserAccountMapper.toModel(entity.createdByUser) : null;

    model.updatedBy = entity.updatedBy;
    model.updatedByUser = entity?.updatedByUser ? UserAccountMapper.toModel(entity.updatedByUser) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}

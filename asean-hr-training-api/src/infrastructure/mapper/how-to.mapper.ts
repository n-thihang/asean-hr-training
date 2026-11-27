import { HowToModel } from '@domain/model/how-to.model';
import { HowToEntity } from '@infrastructure/entities/how-to.entity';
import { CreateHowToDto } from '@presentations/dtos/how-to/create-how-to.dto';
import { HowToResponseDto } from '@presentations/dtos/how-to/how-to-response.dto';
import { FormatHelper } from '@presentations/helper';

export class HowToMapper {
  public static toDto(entity: HowToEntity | HowToModel): HowToResponseDto {
    const dto = new HowToResponseDto();
    dto.id = entity.uuid;
    dto.imageUrl = entity.imageUrl;
    dto.title = entity.title;
    dto.subTitle = entity.subTitle;
    dto.summary = entity.summary;
    dto.content = entity.content;
    dto.isPublished = entity.isPublished;
    dto.publishedAt = FormatHelper.formatDatetime(entity.publishedAt);
    dto.countryId = entity.countryId;
    return dto;
  }

  public static toModel(entity: HowToEntity): HowToModel {
    const model = new HowToModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.imageUrl = entity.imageUrl;
    model.title = entity.title;
    model.subTitle = entity.subTitle;
    model.summary = entity.summary;
    model.content = entity.content;
    model.isPublished = entity.isPublished;
    model.publishedAt = entity.publishedAt;
    model.countryId = entity.countryId;
    return model;
  }

  public static toCreateEntity(dto: CreateHowToDto): HowToEntity {
    const entity = new HowToEntity();
    entity.title = dto.title;
    entity.subTitle = dto.subTitle;
    entity.summary = dto.summary;
    entity.content = dto.content;
    entity.isPublished = dto.isPublished;
    entity.publishedAt = new Date(dto.publishedAt);

    return entity;
  }
}

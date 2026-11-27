import { UserAccountModel } from '@domain/model';
import { HowToModel } from '@domain/model/how-to.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { HOW_TO_STORAGE_CONTAINER } from '@infrastructure/common/constants';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { CreateHowToDto } from '@presentations/dtos/how-to/create-how-to.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { BadRequestException } from '@nestjs/common';

export class CreateHowToUsecases implements UseCase<HowToModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,

    private readonly firebaseService: FirebaseService,
  ) {}

  async execute(user: UserAccountModel, dto: CreateHowToDto, image: Express.Multer.File): Promise<HowToModel> {
    const country = await this.unitOfWork.getCountryRepository().findCountryByUUID(dto.countryId);
    if (!country) {
      throw new BadRequestException('Country is not available');
    }

    const countryId = country.id;
    const { originalname, buffer, mimetype } = image;
    const fileName = `${HOW_TO_STORAGE_CONTAINER}/${Date.now()}_${originalname}`;
    const imageUrl = await this.firebaseService.uploadFile(fileName, buffer, mimetype);
    const publicImageUrl = decodeURIComponent(imageUrl.substring(0, imageUrl.indexOf('?')));

    const howToModel = await this.unitOfWork.getHowToRepository().createHowTo(dto, user, publicImageUrl, countryId);

    return howToModel;
  }
}

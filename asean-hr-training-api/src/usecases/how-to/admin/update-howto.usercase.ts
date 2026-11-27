import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { HOW_TO_STORAGE_CONTAINER } from '@infrastructure/common/constants';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { UpdateHowToDto } from '@presentations/dtos/how-to/update-how-to.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateHowToUsecases implements UseCase<boolean> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}

  async execute(uuid: string, dto: UpdateHowToDto, image: Express.Multer.File): Promise<boolean> {
    const country = await this.unitOfWork.getCountryRepository().findCountryByUUID(dto.countryId);
    if (!country) {
      throw new BadRequestException('Country is not available');
    }
    const countryId = country.id;

    const oldHowTo = await this.unitOfWork.getHowToRepository().findOneByUUID(uuid);
    if (!oldHowTo) {
      throw new NotFoundException('How to not found');
    }
    const url = new URL(oldHowTo.imageUrl);
    const filePath = url.pathname;
    const preFileName = 'how-to/' + decodeURIComponent(filePath.substring(filePath.lastIndexOf('/') + 1));

    await this.firebaseService.deleteFile(preFileName);
    const { originalname, buffer, mimetype } = image;
    const fileName = `${HOW_TO_STORAGE_CONTAINER}/${Date.now()}_${originalname}`;
    const imageUrl = await this.firebaseService.uploadFile(fileName, buffer, mimetype);

    const result = await this.unitOfWork.getHowToRepository().updateHowto(uuid, dto, imageUrl, countryId);

    return result;
  }
}

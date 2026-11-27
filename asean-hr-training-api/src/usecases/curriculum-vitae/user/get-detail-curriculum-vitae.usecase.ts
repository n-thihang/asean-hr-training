import { CurriculumVitaeModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UserAccountModel } from '@domain/model';
import { NotFoundException } from '@nestjs/common';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';

export class GetDetailCurriculumVitaeByUserUseCase implements UseCase<CurriculumVitaeModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}
  public async execute(user: UserAccountModel, cvId: number): Promise<CurriculumVitaeModel> {
    const curriculumVitae = await this.unitOfWork
      .getCurriculumVitaeRepository()
      .getDetailCurriculumVitae(user.id, cvId);
    if (!Boolean(curriculumVitae)) {
      throw new NotFoundException(`Not found fetching CV of ${cvId}`);
    }
    curriculumVitae.filePath = await this.firebaseService.getFileUrl(curriculumVitae.fileName);
    return curriculumVitae;
  }
}

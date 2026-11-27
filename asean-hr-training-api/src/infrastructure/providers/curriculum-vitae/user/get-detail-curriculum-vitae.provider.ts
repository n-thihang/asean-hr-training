import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailCurriculumVitaeByUserUseCase } from 'src/usecases/curriculum-vitae/user/get-detail-curriculum-vitae.usecase';
export const GetDetailCurriculumVitaeByUserProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.GetDetailCurriculumVitaeByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new GetDetailCurriculumVitaeByUserUseCase(unitOfWork, firebaseService)),
};

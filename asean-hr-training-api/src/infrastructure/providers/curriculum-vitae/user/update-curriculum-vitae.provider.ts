import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UpdateCurriculumVitaeByUserUseCase } from 'src/usecases/curriculum-vitae/user/update-curriculum-vitae.usecase';
export const UpdateCurriculumVitaeByUserProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.UpdateCurriculumVitaeByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new UpdateCurriculumVitaeByUserUseCase(unitOfWork, firebaseService)),
};

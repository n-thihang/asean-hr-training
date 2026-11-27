import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCurriculumVitaeByUserUseCase } from 'src/usecases/curriculum-vitae/user/delete-curriculum-vitae.usecase';

export const DeleteCurriculumVitaeByUserProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.DeleteCurriculumVitaeByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new DeleteCurriculumVitaeByUserUseCase(unitOfWork, firebaseService)),
};

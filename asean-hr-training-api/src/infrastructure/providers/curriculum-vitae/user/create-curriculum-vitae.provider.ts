import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { CreateCurriculumVitaeByUserUseCase } from 'src/usecases/curriculum-vitae/user/create-curriculum-vitae.usecase';
export const CreateCurriculumVitaeByUserProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.CreateCurriculumVitaeByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new CreateCurriculumVitaeByUserUseCase(unitOfWork, firebaseService)),
};

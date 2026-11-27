import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { CreateCurriculumVitaeByAdminUseCase } from 'src/usecases/curriculum-vitae/admin/create-curriculum-vitae.usecase';
export const CreateCurriculumVitaeByAdminProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.CreateCurriculumVitaeByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new CreateCurriculumVitaeByAdminUseCase(unitOfWork, firebaseService)),
};

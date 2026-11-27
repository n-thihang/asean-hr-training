import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UpdateCurriculumVitaeByAdminUseCase } from 'src/usecases/curriculum-vitae/admin/update-curriculum-vitae.usecase';
export const UpdateCurriculumVitaeByAdminProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.UpdateCurriculumVitaeByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new UpdateCurriculumVitaeByAdminUseCase(unitOfWork, firebaseService)),
};

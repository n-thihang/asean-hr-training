import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCurriculumVitaeByAdminUseCase } from 'src/usecases/curriculum-vitae/admin/delete-curriculum-vitae.usecase';
export const DeleteCurriculumVitaeByAdminProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.DeleteCurriculumVitaeByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new DeleteCurriculumVitaeByAdminUseCase(unitOfWork, firebaseService)),
};

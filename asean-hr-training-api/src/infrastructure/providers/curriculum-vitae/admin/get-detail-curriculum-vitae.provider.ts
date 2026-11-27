import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailCurriculumVitaeByAdminUseCase } from 'src/usecases/curriculum-vitae/admin/get-detail-curriculum-vitae.usecase';
export const GetDetailCurriculumVitaeByAdminProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.GetDetailCurriculumVitaeByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new GetDetailCurriculumVitaeByAdminUseCase(unitOfWork, firebaseService)),
};

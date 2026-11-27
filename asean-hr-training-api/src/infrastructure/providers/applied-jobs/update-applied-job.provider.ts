import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateAppliedJobUseCases } from 'src/usecases/applied-jobs/admin/update-applied-job.usecase';

export const UpdateAppliedJobProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.UpdateAppliedJobUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new UpdateAppliedJobUseCases(unitOfWork, firebaseService)),
};

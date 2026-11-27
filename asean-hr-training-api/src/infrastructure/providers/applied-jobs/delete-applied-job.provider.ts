import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteAppliedJobUseCases } from 'src/usecases/applied-jobs/admin/delete-applied-job.usecase';

export const DeleteAppliedJobProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.DeleteAppliedJobUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new DeleteAppliedJobUseCases(unitOfWork, firebaseService)),
};

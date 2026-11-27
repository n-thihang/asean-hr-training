import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateAppliedJobUseCases } from 'src/usecases/applied-jobs/user/create-applied-job.usecase';

export const CreateAppliedJobProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.CreateAppliedJobUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new CreateAppliedJobUseCases(unitOfWork, firebaseService)),
};

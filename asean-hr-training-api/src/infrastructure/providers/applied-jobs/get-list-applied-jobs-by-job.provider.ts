import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListAppliedJobsByJobUseCases } from 'src/usecases/applied-jobs/company-user/get-list-applied-jobs-by-job.usecase';

export const GetListAppliedJobsByJobProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.GetListAppliedJobsByJobUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new GetListAppliedJobsByJobUseCases(unitOfWork, firebaseService)),
};

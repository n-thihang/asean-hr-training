import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailAppliedJobByUserUseCases } from 'src/usecases/applied-jobs/user/get-detail-applied-job-by-user.usecase';

export const GetDetailAppliedJobByUserProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.GetDetailAppliedJobByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new GetDetailAppliedJobByUserUseCases(unitOfWork, firebaseService)),
};

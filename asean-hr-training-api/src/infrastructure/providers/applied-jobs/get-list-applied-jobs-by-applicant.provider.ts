import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListAppliedJobsByApplicantUseCases } from 'src/usecases/applied-jobs/user/get-list-applied-jobs-by-applicant.usecase';

export const GetListAppliedJobsByApplicantProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.GetListAppliedJobsByApplicantUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new GetListAppliedJobsByApplicantUseCases(unitOfWork, firebaseService)),
};

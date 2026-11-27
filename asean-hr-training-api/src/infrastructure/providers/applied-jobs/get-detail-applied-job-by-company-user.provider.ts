import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailAppliedJobByCompanyUserUseCases } from 'src/usecases/applied-jobs/company-user/get-detail-applied-job-by-company-user.usecase';

export const GetDetailAppliedJobByCompanyUserProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.GetDetailAppliedJobByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new GetDetailAppliedJobByCompanyUserUseCases(unitOfWork, firebaseService)),
};

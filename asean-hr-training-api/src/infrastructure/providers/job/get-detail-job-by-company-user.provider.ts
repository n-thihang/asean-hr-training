import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailJobByCompanyUserUseCases } from 'src/usecases/job/company-user/get-detail-job-by-company-user.usecase';

export const GetDetailJobByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailJobByCompanyUserUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailJobByCompanyUserUseCases(unitOfWork)),
};

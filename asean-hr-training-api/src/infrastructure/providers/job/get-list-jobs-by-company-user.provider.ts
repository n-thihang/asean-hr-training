import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListJobsByCompanyUserUseCases } from 'src/usecases/job/company-user/get-list-jobs-by-company-user.usecase';

export const GetListJobsByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListJobsByCompanyUserUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListJobsByCompanyUserUseCases(unitOfWork)),
};

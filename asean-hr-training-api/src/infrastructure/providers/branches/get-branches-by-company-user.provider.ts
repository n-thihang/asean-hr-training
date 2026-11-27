import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetBranchesByCompanyUserUseCases } from 'src/usecases/branches/company-user/get-branches-by-company-user.usecase';

export const GetBranchesByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetBranchesByCompanyUserUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetBranchesByCompanyUserUseCases(unitOfWork)),
};

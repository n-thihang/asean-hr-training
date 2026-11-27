import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetUserAccountListByCompanyManagerUseCase } from 'src/usecases/user-account/company-manager/get-user-account-list-by-company-manager.usecase';

export const GetUserAccountListByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetUserAccountListByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetUserAccountListByCompanyManagerUseCase(unitOfWork)),
};

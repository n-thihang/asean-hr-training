import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { RestoreUserAccountByCompanyManagerUseCase } from 'src/usecases/user-account/company-manager/restore-user-account-by-company-manager.usecase';

export const RestoreUserAccountByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.RestoreUserAccountByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new RestoreUserAccountByCompanyManagerUseCase(unitOfWork)),
};

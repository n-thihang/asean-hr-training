import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateUserAccountByCompanyManagerUseCase } from 'src/usecases/user-account/company-manager/update-user-account-by-company-manager.usecase';

export const UpdateUserAccountByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateUserAccountByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateUserAccountByCompanyManagerUseCase(unitOfWork)),
};

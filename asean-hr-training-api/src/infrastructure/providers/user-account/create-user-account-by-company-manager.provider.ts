import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateUserAccountByCompanyManagerUseCase } from 'src/usecases/user-account/company-manager/create-user-account-by-company-manager.usecase';

export const CreateUserAccountByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateUserAccountByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateUserAccountByCompanyManagerUseCase(unitOfWork)),
};

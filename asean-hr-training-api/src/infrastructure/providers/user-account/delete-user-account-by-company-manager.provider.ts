import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteUserAccountByCompanyManagerUseCase } from 'src/usecases/user-account/company-manager/delete-user-account-by-company-manager.usecase';

export const DeleteUserAccountByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteUserAccountByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteUserAccountByCompanyManagerUseCase(unitOfWork)),
};

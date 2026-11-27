import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { RestoreUserAccountByAdminUseCase } from 'src/usecases/user-account/admin/restore-user-account-by-admin.usecase';

export const RestoreUserAccountByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.RestoreUserAccountByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new RestoreUserAccountByAdminUseCase(unitOfWork)),
};

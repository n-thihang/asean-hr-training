import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateUserAccountByAdminUseCase } from 'src/usecases/user-account/admin/update-user-account-by-admin.usecase';

export const UpdateUserAccountByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateUserAccountByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateUserAccountByAdminUseCase(unitOfWork)),
};

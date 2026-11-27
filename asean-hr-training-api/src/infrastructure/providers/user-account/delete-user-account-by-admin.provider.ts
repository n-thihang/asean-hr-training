import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteUserAccountByAdminUseCase } from 'src/usecases/user-account/admin/delete-user-account-by-admin.usecase';

export const DeleteUserAccountByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteUserAccountByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteUserAccountByAdminUseCase(unitOfWork)),
};

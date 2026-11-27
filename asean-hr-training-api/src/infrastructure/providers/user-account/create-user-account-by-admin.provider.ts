import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateUserAccountByAdminUseCase } from 'src/usecases/user-account/admin/create-user-account-by-admin.usecase';

export const CreateUserAccountByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateUserAccountByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateUserAccountByAdminUseCase(unitOfWork)),
};

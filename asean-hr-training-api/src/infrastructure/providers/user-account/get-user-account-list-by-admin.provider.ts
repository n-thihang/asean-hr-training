import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetUserAccountListByAdminUseCase } from 'src/usecases/user-account/admin/get-user-account-list-by-admin.usecase';

export const GetUserAccountListByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetUserAccountListByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetUserAccountListByAdminUseCase(unitOfWork)),
};

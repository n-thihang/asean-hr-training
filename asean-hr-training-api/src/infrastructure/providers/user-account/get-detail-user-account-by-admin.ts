import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailUserAccountByAdminUseCase } from 'src/usecases/user-account/admin/get-detail-user-account-by-admin.usecase';

export const GetDetailUserAccountByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailUserAccountByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailUserAccountByAdminUseCase(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailUserAccountByCompanyManagerUseCase } from 'src/usecases/user-account/company-manager/get-detail-user-account-by-company-manager.usecase';

export const GetDetailUserAccountByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailUserAccountByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailUserAccountByCompanyManagerUseCase(unitOfWork)),
};

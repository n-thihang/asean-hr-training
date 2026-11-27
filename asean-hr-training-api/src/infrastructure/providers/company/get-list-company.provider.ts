import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListCompanyUseCase } from 'src/usecases/companies/public';

export const GetListCompanyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListCompanyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListCompanyUseCase(unitOfWork)),
};

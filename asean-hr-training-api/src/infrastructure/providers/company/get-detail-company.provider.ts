import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailCompanyUseCase } from 'src/usecases/companies/public/get-detail-company.usecase';

export const GetDetailCompanyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailCompanyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailCompanyUseCase(unitOfWork)),
};

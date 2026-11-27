import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailJobInformationByCompanyUserUseCases } from 'src/usecases/job-information/company-user';

export const GetDetailJobInformationByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailJobInformationByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) =>
    new UseCaseProxy(new GetDetailJobInformationByCompanyUserUseCases(unitOfWork)),
};

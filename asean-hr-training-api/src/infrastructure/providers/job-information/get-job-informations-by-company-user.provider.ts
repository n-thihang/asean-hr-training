import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetJobInformationsByCompanyUserUseCases } from 'src/usecases/job-information/company-user';

export const GetJobInformationsByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetJobInformationsByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetJobInformationsByCompanyUserUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateJobInformationByCompanyUserUseCases } from 'src/usecases/job-information/company-user';

export const CreateJobInformationByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateJobInformationByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateJobInformationByCompanyUserUseCases(unitOfWork)),
};

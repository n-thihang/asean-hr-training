import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateJobInformationByCompanyUserUseCases } from 'src/usecases/job-information/company-user';

export const UpdateJobInformationByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateJobInformationByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateJobInformationByCompanyUserUseCases(unitOfWork)),
};

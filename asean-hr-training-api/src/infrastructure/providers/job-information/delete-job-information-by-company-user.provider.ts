import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteJobInformationByCompanyUserUseCases } from 'src/usecases/job-information/company-user';

export const DeleteJobInformationByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteJobInformationByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteJobInformationByCompanyUserUseCases(unitOfWork)),
};

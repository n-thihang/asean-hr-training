import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateJobInformationUseCases } from 'src/usecases/job-information/admin';

export const CreateJobInformationProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateJobInformationUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateJobInformationUseCases(unitOfWork)),
};

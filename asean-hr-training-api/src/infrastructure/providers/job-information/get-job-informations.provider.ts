import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetJobInformationsUseCases } from 'src/usecases/job-information/admin';

export const GetJobInformationsProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetJobInformationsUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetJobInformationsUseCases(unitOfWork)),
};

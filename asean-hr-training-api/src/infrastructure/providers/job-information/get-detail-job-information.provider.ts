import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailJobInformationUseCases } from 'src/usecases/job-information/admin';

export const GetDetailJobInformationProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailJobInformationUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailJobInformationUseCases(unitOfWork)),
};

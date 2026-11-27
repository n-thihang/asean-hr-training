import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateJobInformationUseCases } from 'src/usecases/job-information/admin';

export const UpdateJobInformationProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateJobInformationUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateJobInformationUseCases(unitOfWork)),
};

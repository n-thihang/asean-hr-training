import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteJobInformationUseCases } from 'src/usecases/job-information/admin';

export const DeleteJobInformationProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteJobInformationUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteJobInformationUseCases(unitOfWork)),
};

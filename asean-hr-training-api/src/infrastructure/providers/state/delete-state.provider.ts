import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteStateUseCases } from 'src/usecases/state/admin/delete-state.usecase';

export const DeleteStateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteStateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteStateUseCases(unitOfWork)),
};

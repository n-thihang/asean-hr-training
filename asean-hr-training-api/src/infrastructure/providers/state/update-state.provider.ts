import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateStateUseCases } from 'src/usecases/state/admin/update-state.usecase';

export const UpdateStateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateStateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateStateUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateStateUseCases } from 'src/usecases/state/admin/create-state.usecase';

export const CreateStateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateStateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateStateUseCases(unitOfWork)),
};

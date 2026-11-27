import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetStatesListUseCase } from 'src/usecases/state/public/get-states-list.usecase';

export const GetStatesListProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetStatesListUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetStatesListUseCase(unitOfWork)),
};

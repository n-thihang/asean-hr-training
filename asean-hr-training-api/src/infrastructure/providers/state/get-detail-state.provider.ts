import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailStateUseCase } from 'src/usecases/state/public/get-detail-state.usecase';

export const GetDetailStateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailStateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailStateUseCase(unitOfWork)),
};

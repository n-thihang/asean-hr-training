import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetStatesListByStateIdUseCase } from 'src/usecases/state/public/get-states-list-by-stateId.usecase';

export const GetStatesListByStateIdProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetStatesListByStateIdUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetStatesListByStateIdUseCase(unitOfWork)),
};

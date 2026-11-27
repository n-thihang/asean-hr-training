import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListCitiesByStateUseCases } from 'src/usecases/city/public/get-list-cities-by-state.usecase';

export const GetListCitiesByStateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListCitiesByStateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListCitiesByStateUseCases(unitOfWork)),
};

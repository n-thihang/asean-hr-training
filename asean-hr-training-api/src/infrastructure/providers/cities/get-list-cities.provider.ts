import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetCitiesListUseCases } from 'src/usecases/city/public/get-list-cities.usecase';

export const GetListCitiesProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListCitiesUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetCitiesListUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetCountriesListUseCases } from 'src/usecases/country/public/get-countries-list.usecase';

export const GetCountriesListProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetCountriesListUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetCountriesListUseCases(unitOfWork)),
};

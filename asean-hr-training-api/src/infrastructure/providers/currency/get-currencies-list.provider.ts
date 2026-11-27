import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetCurrenciesListUseCases } from 'src/usecases/currency/public/get-currencies-list.usecase';

export const GetCurrenciesListProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetCurrenciesListUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetCurrenciesListUseCases(unitOfWork)),
};

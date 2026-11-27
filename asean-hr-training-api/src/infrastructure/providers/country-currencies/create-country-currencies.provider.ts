import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateCountryCurrencyUseCases } from '../../../usecases/country-currency/admin/create-country-currency.usecase';

export const CreateCountryCurrenciesProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateCountryCurrencyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateCountryCurrencyUseCases(unitOfWork)),
};

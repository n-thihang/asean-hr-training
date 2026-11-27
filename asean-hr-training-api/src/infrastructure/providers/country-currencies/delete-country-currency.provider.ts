import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCountryCurrencyUseCase } from '../../../usecases/country-currency/admin/delete-country-currency.usecase';

export const DeleteCountryCurrencyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteCountryCurrencyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteCountryCurrencyUseCase(unitOfWork)),
};

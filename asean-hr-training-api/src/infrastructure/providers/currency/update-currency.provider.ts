import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateCurrencyUseCase } from 'src/usecases/currency/admin/update-currency.usecase';

export const UpdateCurrencyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateCurrencyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateCurrencyUseCase(unitOfWork)),
};

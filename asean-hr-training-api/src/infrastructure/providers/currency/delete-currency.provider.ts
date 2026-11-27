import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCurrencyUseCases } from 'src/usecases/currency/admin/delete-currency.usecase';

export const DeleteCurrencyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteCurrencyUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteCurrencyUseCases(unitOfWork)),
};

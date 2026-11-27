import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateCurrencyUseCases } from 'src/usecases/currency/admin/create-currency.usecase';

export const CreateCurrencyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateCurrencyUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateCurrencyUseCases(unitOfWork)),
};

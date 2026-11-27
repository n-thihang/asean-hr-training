import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailCurrencyUseCases } from 'src/usecases/currency/public/get-detail-currency.usecase';

export const GetDetailCurrencyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailCurrencyUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailCurrencyUseCases(unitOfWork)),
};

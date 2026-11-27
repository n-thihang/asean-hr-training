import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailCountryUseCases } from 'src/usecases/country/public/get-detail-country.usecase';

export const GetDetailCountryProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailCountryUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailCountryUseCases(unitOfWork)),
};

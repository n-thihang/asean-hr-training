import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailCityUseCases } from 'src/usecases/city/public/get-detail-city.usecase';

export const GetDetailCityProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailCityUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailCityUseCases(unitOfWork)),
};

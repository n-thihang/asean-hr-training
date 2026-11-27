import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListDistrictsByCityUseCases } from 'src/usecases/district/public/get-list-districts-by-city.usecase';

export const GetListDistrictsByCityProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListDistrictsByCityUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListDistrictsByCityUseCases(unitOfWork)),
};

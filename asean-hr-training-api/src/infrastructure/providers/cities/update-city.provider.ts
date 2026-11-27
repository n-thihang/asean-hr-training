import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateCityUseCases } from 'src/usecases/city/admin/update-city.usecase';

export const UpdateCityProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateCityUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateCityUseCases(unitOfWork)),
};

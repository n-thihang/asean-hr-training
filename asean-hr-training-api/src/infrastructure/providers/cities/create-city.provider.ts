import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateCityUseCases } from 'src/usecases/city/admin/create-city.usecase';

export const CreateCityProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateCityUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateCityUseCases(unitOfWork)),
};

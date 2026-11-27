import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCityUseCases } from 'src/usecases/city/admin/delete-city.usecase';

export const DeleteCityProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteCityUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteCityUseCases(unitOfWork)),
};

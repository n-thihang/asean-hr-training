import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDistrictsListUseCases } from 'src/usecases/district/public/get-list-districts.usecase';

export const GetListDistrictsProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListDistrictsUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDistrictsListUseCases(unitOfWork)),
};

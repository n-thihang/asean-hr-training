import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetIndustriesListUseCase } from 'src/usecases/industry/public/get-industries-list.usecase';

export const GetIndustriesListProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetIndustriesListUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetIndustriesListUseCase(unitOfWork)),
};

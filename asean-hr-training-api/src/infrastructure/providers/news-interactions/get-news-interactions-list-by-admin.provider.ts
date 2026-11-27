import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetNewsInteractionsListByAdminUseCase } from 'src/usecases/news-interactions/admin/get-news-interactions-list-by-admin.usecase';

export const GetNewsInteractionsListByAdminProvider = {
  provide: UsecasesProxyProvide.GetNewsInteractionsListByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetNewsInteractionsListByAdminUseCase(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { RestoreNewsByAdminUseCase } from 'src/usecases/news/admin/restore-news-by-company-manager.usecase';

export const RestoreNewsByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.RestoreNewsByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new RestoreNewsByAdminUseCase(unitOfWork)),
};

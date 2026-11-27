import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteNewsByAdminUseCase } from 'src/usecases/news/admin/delete-news-by-company-manager.usecase';

export const DeleteNewsByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteNewsByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteNewsByAdminUseCase(unitOfWork)),
};

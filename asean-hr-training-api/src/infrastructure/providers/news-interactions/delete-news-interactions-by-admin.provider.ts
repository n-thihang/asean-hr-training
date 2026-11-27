import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteNewsInteractionsByAdminUseCase } from 'src/usecases/news-interactions/admin/delete-news-interactions-by-admin.usecase';

export const DeleteNewsInteractionsByAdminProvider = {
  provide: UsecasesProxyProvide.DeleteNewsInteractionsByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteNewsInteractionsByAdminUseCase(unitOfWork)),
};

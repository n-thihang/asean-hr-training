import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateNewsInteractionsByAdminUseCase } from 'src/usecases/news-interactions/admin/update-news-interactions-by-admin.usecase';

export const UpdateNewsInteractionsByAdminProvider = {
  provide: UsecasesProxyProvide.UpdateNewsInteractionsByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateNewsInteractionsByAdminUseCase(unitOfWork)),
};

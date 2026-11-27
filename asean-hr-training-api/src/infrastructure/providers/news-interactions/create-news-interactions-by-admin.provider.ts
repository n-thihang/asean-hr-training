import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateNewsInteractionsByAdminUseCase } from 'src/usecases/news-interactions/admin/create-news-interactions-by-admin.usecase';

export const CreateNewsInteractionsByAdminProvider = {
  provide: UsecasesProxyProvide.CreateNewsInteractionsByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateNewsInteractionsByAdminUseCase(unitOfWork)),
};

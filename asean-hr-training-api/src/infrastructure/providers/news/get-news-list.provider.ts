import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetNewsListUseCase } from 'src/usecases/news/public/get-news-list.usecase';

export const GetNewsListProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetNewsListUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetNewsListUseCase(unitOfWork)),
};

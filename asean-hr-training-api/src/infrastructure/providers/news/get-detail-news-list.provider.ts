import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailNewsUseCase } from 'src/usecases/news/public/get-detail-news.usecase';

export const GetDetailNewsProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailNewsUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailNewsUseCase(unitOfWork)),
};
GetDetailNewsUseCase;

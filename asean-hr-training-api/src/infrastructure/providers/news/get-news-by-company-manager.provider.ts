import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetNewsListByCompanyManagerUseCase } from 'src/usecases/news/company-manager/get-news-list-by-company-manager.usecase';

export const GetNewsListByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetNewsListByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetNewsListByCompanyManagerUseCase(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailNewsByCompanyManagerUseCase } from 'src/usecases/news/company-manager/get-detail-news-by-company-manager.usecase';

export const GetDetailNewsByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailNewsByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailNewsByCompanyManagerUseCase(unitOfWork)),
};

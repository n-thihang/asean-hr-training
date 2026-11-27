import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { RestoreNewsByCompanyUserUseCase } from 'src/usecases/news/company-user/restore-news-by-company-user.usecase';

export const RestoreNewsByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.RestoreNewsByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new RestoreNewsByCompanyUserUseCase(unitOfWork)),
};

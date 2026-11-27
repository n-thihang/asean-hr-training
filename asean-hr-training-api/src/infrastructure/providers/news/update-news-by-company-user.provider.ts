import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateNewsByCompanyUserUseCase } from 'src/usecases/news/company-user/update-news-by-company-user.usecase';

export const UpdateNewsByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateNewsByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateNewsByCompanyUserUseCase(unitOfWork)),
};

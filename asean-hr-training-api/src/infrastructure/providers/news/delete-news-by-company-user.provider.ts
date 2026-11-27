import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteNewsByCompanyUserUseCase } from 'src/usecases/news/company-user/delete-news-by-company-user.usecase';

export const DeleteNewsByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteNewsByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteNewsByCompanyUserUseCase(unitOfWork)),
};

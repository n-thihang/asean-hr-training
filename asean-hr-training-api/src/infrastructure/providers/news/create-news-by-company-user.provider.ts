import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateNewsByCompanyUserUseCase } from 'src/usecases/news/company-user/create-news-by-company-user.usecase';

export const CreateNewsByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateNewsByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateNewsByCompanyUserUseCase(unitOfWork)),
};

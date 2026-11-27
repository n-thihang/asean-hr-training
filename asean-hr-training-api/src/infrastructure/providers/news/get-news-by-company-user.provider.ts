// import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
// import { UnitOfWork } from '@infrastructure/repositories';
// import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
// import { GetNewsByCompanyUserUseCase } from 'src/usecases/news/company-user/get-news-by-company-user.usecase';

// export const GetNewsByCompanyUserProvider = {
//   inject: [UnitOfWork],
//   provide: UsecasesProxyProvide.GetNewsByCompanyUserUseCase,
//   useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetNewsByCompanyUserUseCase(unitOfWork)),
// };

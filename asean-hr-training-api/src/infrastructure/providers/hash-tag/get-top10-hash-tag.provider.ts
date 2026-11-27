import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetTop10HashTagUseCases } from 'src/usecases/hash-tag/public/get-top10-hash-tag.usecase';

export const GetTop10HashtagProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetTop10HashTagUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetTop10HashTagUseCases(unitOfWork)),
};

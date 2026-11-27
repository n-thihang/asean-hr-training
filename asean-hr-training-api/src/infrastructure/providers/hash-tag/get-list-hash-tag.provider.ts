import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListHashTagUseCases } from 'src/usecases/hash-tag/admin/get-list-hash-tag.usecase';

export const GetListHashtagProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListHashTagUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListHashTagUseCases(unitOfWork)),
};

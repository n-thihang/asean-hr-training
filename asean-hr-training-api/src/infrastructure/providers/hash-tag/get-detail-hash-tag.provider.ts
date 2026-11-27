import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailHashTagUseCases } from 'src/usecases/hash-tag/admin/get-detail-hash-tag.usecase';

export const GetDetailHashtagProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailHashTagUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailHashTagUseCases(unitOfWork)),
};

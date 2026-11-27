import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateHashTagUseCases } from 'src/usecases/hash-tag/admin/update-hash-tag.usecase';

export const UpdateHashtagProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateHashTagUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateHashTagUseCases(unitOfWork)),
};

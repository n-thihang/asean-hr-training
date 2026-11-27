import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteHashTagUseCases } from 'src/usecases/hash-tag/admin/delete-hash-tag.usecase';

export const DeleteHashtagProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteHashTagUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteHashTagUseCases(unitOfWork)),
};

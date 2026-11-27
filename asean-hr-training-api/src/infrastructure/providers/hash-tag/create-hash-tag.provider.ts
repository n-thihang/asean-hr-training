import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateHashTagUseCases } from 'src/usecases/hash-tag/admin/create-hash-tag.usecase';

export const CreateHashtagProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateHashTagUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateHashTagUseCases(unitOfWork)),
};

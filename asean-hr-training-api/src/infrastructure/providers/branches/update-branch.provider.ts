import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateBranchUseCases } from 'src/usecases/branches/admin/update-branch.usecase';

export const UpdateBranchProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateBranchUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateBranchUseCases(unitOfWork)),
};

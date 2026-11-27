import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteBranchUseCases } from 'src/usecases/branches/admin/delete-branch.usecase';

export const DeleteBranchProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteBranchUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteBranchUseCases(unitOfWork)),
};

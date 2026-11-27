import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateBranchUseCases } from 'src/usecases/branches/admin/create-branch.usecase';

export const CreateBranchProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateBranchUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateBranchUseCases(unitOfWork)),
};

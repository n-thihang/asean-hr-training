import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteBranchByCompanyManagerUseCases } from 'src/usecases/branches/company-manager/delete-branch-by-company-manager.usecase';

export const DeleteBranchByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteBranchByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteBranchByCompanyManagerUseCases(unitOfWork)),
};

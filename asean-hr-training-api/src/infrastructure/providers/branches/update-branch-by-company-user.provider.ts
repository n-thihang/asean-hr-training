import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateBranchByCompanyUserUseCases } from 'src/usecases/branches/company-user/update-branch-by-company-user.usecase';

export const UpdateBranchByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateBranchByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateBranchByCompanyUserUseCases(unitOfWork)),
};

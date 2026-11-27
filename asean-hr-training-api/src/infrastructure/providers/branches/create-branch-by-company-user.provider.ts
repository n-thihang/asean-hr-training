import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateBranchByCompanyUserUseCases } from 'src/usecases/branches/company-user/create-branch-by-company-user.usecase';

export const CreateBranchByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateBranchByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateBranchByCompanyUserUseCases(unitOfWork)),
};

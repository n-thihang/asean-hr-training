import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetBranchesListUseCases } from 'src/usecases/branches/public/get-branches-list.usecase';

export const GetBranchesListProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetBranchesListUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetBranchesListUseCases(unitOfWork)),
};

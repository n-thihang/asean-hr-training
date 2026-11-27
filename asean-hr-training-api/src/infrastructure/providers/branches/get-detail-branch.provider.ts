import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailBranchUseCases } from 'src/usecases/branches/public/get-detail-branch.usecase';

export const GetDetailBranchProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailBranchUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailBranchUseCases(unitOfWork)),
};

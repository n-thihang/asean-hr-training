import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateAppliedJobStatusUseCases } from 'src/usecases/applied-jobs/company-user/update-applied-job-status.usecase';

export const UpdateAppliedJobStatusProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateAppliedJobStatusUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateAppliedJobStatusUseCases(unitOfWork)),
};

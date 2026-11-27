import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateJobByAdminUseCases } from 'src/usecases/job/admin/update-job-by-admin.usecase';

export const UpdateJobByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateJobByAdminUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateJobByAdminUseCases(unitOfWork)),
};

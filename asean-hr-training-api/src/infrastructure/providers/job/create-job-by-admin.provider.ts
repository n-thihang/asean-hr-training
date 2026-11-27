import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateJobByAdminUseCases } from 'src/usecases/job/admin/create-job-by-admin.usecase';

export const CreateJobByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateJobByAdminUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateJobByAdminUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteJobByAdminUseCases } from 'src/usecases/job/admin/delete-job-by-admin.usecase';

export const DeleteJobByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteJobByAdminUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteJobByAdminUseCases(unitOfWork)),
};

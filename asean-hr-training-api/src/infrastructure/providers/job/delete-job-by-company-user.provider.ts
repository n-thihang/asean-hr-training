import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteJobByCompanyUserUseCases } from 'src/usecases/job/company-user/delete-job-by-company-user.usecase';

export const DeleteJobByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteJobByCompanyUserUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteJobByCompanyUserUseCases(unitOfWork)),
};

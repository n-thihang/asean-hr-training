import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateJobByCompanyUserUseCases } from 'src/usecases/job/company-user/create-job-by-company-user.usecase';

export const CreateJobByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateJobByCompanyUserUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateJobByCompanyUserUseCases(unitOfWork)),
};

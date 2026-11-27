import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateJobTemplateByCompanyUserUseCases } from 'src/usecases/job-templates/company-user';

export const CreateJobTemplateByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateJobTemplateByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateJobTemplateByCompanyUserUseCases(unitOfWork)),
};

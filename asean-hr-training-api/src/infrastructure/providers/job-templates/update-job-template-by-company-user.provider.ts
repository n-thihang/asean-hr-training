import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateJobTemplateByCompanyUserUseCases } from 'src/usecases/job-templates/company-user';

export const UpdateJobTemplateByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateJobTemplateByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateJobTemplateByCompanyUserUseCases(unitOfWork)),
};

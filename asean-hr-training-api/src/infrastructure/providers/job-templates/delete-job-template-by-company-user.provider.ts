import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteJobTemplateByCompanyUserUseCases } from 'src/usecases/job-templates/company-user';

export const DeleteJobTemplateByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteJobTemplateByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteJobTemplateByCompanyUserUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailJobTemplateByCompanyUserUseCases } from 'src/usecases/job-templates/company-user';

export const GetDetailJobTemplateByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailJobTemplateByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailJobTemplateByCompanyUserUseCases(unitOfWork)),
};

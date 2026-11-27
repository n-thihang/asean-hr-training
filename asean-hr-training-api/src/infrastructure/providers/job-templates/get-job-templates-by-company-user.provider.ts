import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetJobTemplatesByCompanyUserUseCases } from 'src/usecases/job-templates/company-user';

export const GetJobTemplatesByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetJobTemplatesByCompanyUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetJobTemplatesByCompanyUserUseCases(unitOfWork)),
};

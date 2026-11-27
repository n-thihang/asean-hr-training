import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailJobTemplateUseCases } from 'src/usecases/job-templates/admin';

export const GetDetailJobTemplateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailJobTemplateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailJobTemplateUseCases(unitOfWork)),
};

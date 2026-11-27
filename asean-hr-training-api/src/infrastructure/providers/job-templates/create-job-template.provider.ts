import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateJobTemplateUseCases } from 'src/usecases/job-templates/admin';

export const CreateJobTemplateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateJobTemplateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateJobTemplateUseCases(unitOfWork)),
};

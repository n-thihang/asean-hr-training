import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateJobTemplateUseCases } from 'src/usecases/job-templates/admin';

export const UpdateJobTemplateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateJobTemplateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateJobTemplateUseCases(unitOfWork)),
};

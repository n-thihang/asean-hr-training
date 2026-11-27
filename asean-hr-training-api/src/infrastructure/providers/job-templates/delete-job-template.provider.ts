import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteJobTemplateUseCases } from 'src/usecases/job-templates/admin';

export const DeleteJobTemplateProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteJobTemplateUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteJobTemplateUseCases(unitOfWork)),
};

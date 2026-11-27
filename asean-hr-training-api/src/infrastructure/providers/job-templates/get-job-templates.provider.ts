import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetJobTemplatesUseCases } from 'src/usecases/job-templates/admin';

export const GetJobTemplatesProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetJobTemplatesUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetJobTemplatesUseCases(unitOfWork)),
};

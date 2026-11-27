import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListJobsUseCases } from 'src/usecases/job/public/get-list-jobs.usecase';

export const GetListJobsProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListJobsUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListJobsUseCases(unitOfWork)),
};

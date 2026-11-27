import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailJobUseCases } from 'src/usecases/job/public/get-detail-job.usecase';

export const GetDetailJobProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailJobUsecase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailJobUseCases(unitOfWork)),
};

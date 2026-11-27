import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DetailHowToUseCases } from 'src/usecases/how-to/public/detail-howto.usecase';

export const DetailHowToProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DetailHowToUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DetailHowToUseCases(unitOfWork)),
};

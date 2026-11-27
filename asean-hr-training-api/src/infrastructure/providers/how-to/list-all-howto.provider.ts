import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { ListAllHowToUsecases } from 'src/usecases/how-to/public/list-all-howto.usercase';

export const ListAllHowToProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.ListAllHowToUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new ListAllHowToUsecases(unitOfWork)),
};

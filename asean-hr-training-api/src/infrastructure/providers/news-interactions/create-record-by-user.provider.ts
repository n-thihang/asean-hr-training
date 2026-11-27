import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateRecordByUserUseCase } from 'src/usecases/news-interactions/user/create-record-by-user.usecase';

export const CreateRecordByUserProvider = {
  provide: UsecasesProxyProvide.CreateRecordByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateRecordByUserUseCase(unitOfWork)),
};

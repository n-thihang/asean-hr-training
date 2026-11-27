import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetUserAccountProfileUseCase } from 'src/usecases/user-account/get-user-account-profile.usecase';

export const GetUserAccountProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetUserAccountProfileUseCase,
  useFactory: (uow: UnitOfWork) => new UseCaseProxy(new GetUserAccountProfileUseCase(uow)),
};

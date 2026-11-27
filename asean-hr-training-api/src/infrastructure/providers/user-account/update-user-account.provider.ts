import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateUserAccountProfileUsecase } from 'src/usecases/user-account/update-user-account-profile.usecase';

export const UpdateUserAccountProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateUserAccountProfileUseCase,
  useFactory: (uow: UnitOfWork) => new UseCaseProxy(new UpdateUserAccountProfileUsecase(uow)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { HanldeEmailErrorUseCases } from 'src/usecases/consumers/email/handle-email-error.usecase';

export const HandleEmailErrorProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.HandleEmailError,
  useFactory: (uow: UnitOfWork) => new UseCaseProxy(new HanldeEmailErrorUseCases(uow)),
};

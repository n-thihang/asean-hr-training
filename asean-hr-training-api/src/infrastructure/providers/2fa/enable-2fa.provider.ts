import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { EnableTwoFAUsecase } from 'src/usecases/2fa';

export const Enable2FAProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.Enable2FA,
  useFactory: (uow: UnitOfWork) => new UseCaseProxy(new EnableTwoFAUsecase(uow)),
};

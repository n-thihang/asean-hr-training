import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { RegisterUseCases } from 'src/usecases/authentication/register.usecase';

export const RegisterProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.RegisterUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new RegisterUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { SendOtpUseCases } from 'src/usecases/authentication/send-otp.usecase';

export const SendOtpProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.SendOtpUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new SendOtpUseCases(unitOfWork)),
};

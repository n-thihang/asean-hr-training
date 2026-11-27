import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Generate2FAQrCodeUseCase } from 'src/usecases/2fa';

export const Generate2FAQrCodeProvider = {
  provide: UsecasesProxyProvide.Generate2FAQrCode,
  useFactory: () => new UseCaseProxy(new Generate2FAQrCodeUseCase()),
};

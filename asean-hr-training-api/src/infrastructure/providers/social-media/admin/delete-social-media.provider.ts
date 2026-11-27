import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { DeleteSocialMediaByAdminUseCases } from 'src/usecases/social-media/admin';

export const DeleteSocialMediaByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteSocialMediaByAdminUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteSocialMediaByAdminUseCases(unitOfWork)),
};

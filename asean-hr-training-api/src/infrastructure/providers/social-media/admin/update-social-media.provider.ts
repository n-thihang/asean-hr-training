import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { UpdateSocialMediaByAdminUseCases } from 'src/usecases/social-media/admin';

export const UpdateSocialMediaByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateSocialMediaByAdminUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateSocialMediaByAdminUseCases(unitOfWork)),
};

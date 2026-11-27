import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { CreateSocialMediaByAdminUseCases } from 'src/usecases/social-media/admin';

export const CreateSocialMediaByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateSocialMediaByAdminUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateSocialMediaByAdminUseCases(unitOfWork)),
};

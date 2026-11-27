import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailSocialMediaUseCases } from 'src/usecases/social-media/public';
import { UnitOfWork } from '@infrastructure/repositories';

export const GetDetailSocialMediaProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailSocialMediaUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailSocialMediaUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListSocialMediaUseCases } from 'src/usecases/social-media/public';
import { UnitOfWork } from '@infrastructure/repositories';

export const GetListSocialMediaProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListSocialMediaUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListSocialMediaUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { DeleteSocialMediaByCompanyManagerUseCases } from 'src/usecases/social-media/company-manager';

export const DeleteSocialByCompanyManagerMediaProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteSocialMediaByCompanyManagerUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteSocialMediaByCompanyManagerUseCases(unitOfWork)),
};

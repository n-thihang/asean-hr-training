import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { UpdateSocialMediaByCompanyUserUseCases } from 'src/usecases/social-media/company-user';

export const UpdateSocialMediaByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateSocialMediaByCompanyUserUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateSocialMediaByCompanyUserUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { CreateSocialMediaUseByCompanyUserUseCases } from 'src/usecases/social-media/company-user';

export const CreateSocialMediaByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateSocialMediaUseByCompanyUserUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateSocialMediaUseByCompanyUserUseCases(unitOfWork)),
};

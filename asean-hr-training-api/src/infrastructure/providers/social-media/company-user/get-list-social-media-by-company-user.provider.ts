import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UnitOfWork } from '@infrastructure/repositories';
import { GetListSocialMediaByCompanyUserUseCases } from 'src/usecases/social-media/company-user';

export const GetListSocialMediaByCompanyUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListSocialMediaByCompanyUserUseCases,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListSocialMediaByCompanyUserUseCases(unitOfWork)),
};

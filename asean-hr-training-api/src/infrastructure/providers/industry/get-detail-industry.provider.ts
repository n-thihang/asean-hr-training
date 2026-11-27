import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailIndustryUseCase } from 'src/usecases/industry/public/get-detail-industry.usecase';

export const GetDetailIndustryProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailIndustryUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailIndustryUseCase(unitOfWork)),
};

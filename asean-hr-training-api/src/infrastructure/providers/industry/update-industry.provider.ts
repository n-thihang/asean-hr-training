import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateIndustryUseCases } from 'src/usecases/industry/admin/update-industry.usecase';

export const UpdateIndustryProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateIndustryUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateIndustryUseCases(unitOfWork)),
};

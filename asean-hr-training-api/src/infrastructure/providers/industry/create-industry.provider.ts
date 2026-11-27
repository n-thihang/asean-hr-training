import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateIndustryUseCases } from 'src/usecases/industry/admin/create-industry.usecase';

export const CreateIndustryProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateIndustryUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateIndustryUseCases(unitOfWork)),
};

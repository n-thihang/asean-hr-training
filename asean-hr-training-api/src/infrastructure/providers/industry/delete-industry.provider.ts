import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteIndustryUseCases } from 'src/usecases/industry/admin/delete-industry.usecase';

export const DeleteIndustryProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteIndustryUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteIndustryUseCases(unitOfWork)),
};

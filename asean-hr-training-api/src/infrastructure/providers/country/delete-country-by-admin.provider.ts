import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCountryByAdminUseCase } from 'src/usecases/country/admin/delete-industry.usecase';

export const DeleteCountryByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteCountryByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteCountryByAdminUseCase(unitOfWork)),
};

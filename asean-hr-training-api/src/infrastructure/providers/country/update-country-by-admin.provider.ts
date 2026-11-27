import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateCountryByAdminUseCase } from 'src/usecases/country/admin/update-country.usecase';

export const UpdateCountryByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateCountryByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateCountryByAdminUseCase(unitOfWork)),
};

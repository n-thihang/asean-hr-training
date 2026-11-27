import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateCountryByAdminUseCase } from 'src/usecases/country/admin/create-country.usecase';

export const CreateCountryByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateCountryByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateCountryByAdminUseCase(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateCompanyUseCase } from 'src/usecases/companies/admin';

export const UpdateCompanyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateCompanyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateCompanyUseCase(unitOfWork)),
};

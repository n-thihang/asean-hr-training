import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateCompanyByCompanyManagerUseCase } from 'src/usecases/companies/company-manager';

export const UpdateCompanyByCompanyManagerProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateCompanyByCompanyManagerUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateCompanyByCompanyManagerUseCase(unitOfWork)),
};

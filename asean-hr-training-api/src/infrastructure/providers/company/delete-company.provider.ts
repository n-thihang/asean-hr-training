import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteCompanyUseCase } from 'src/usecases/companies/admin';

export const DeleteCompanyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteCompanyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteCompanyUseCase(unitOfWork)),
};

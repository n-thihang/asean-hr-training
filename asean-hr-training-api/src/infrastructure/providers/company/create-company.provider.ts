import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateCompanyUseCase } from 'src/usecases/companies/admin';

export const CreateCompanyProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateCompanyUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateCompanyUseCase(unitOfWork)),
};

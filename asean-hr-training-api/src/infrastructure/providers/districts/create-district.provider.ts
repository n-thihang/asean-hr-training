import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateDistrictUseCases } from 'src/usecases/district/admin/create-district.usecase';

export const CreateDistrictProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.CreateDistrictUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new CreateDistrictUseCases(unitOfWork)),
};

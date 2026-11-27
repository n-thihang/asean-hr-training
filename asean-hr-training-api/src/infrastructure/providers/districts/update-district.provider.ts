import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateDistrictUseCases } from 'src/usecases/district/admin/update-district.usecase';

export const UpdateDistrictProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.UpdateDistrictUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new UpdateDistrictUseCases(unitOfWork)),
};

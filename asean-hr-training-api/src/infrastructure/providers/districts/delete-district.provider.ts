import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteDistrictUseCases } from 'src/usecases/district/admin/delete-district.usecase';

export const DeleteDistrictProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.DeleteDistrictUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new DeleteDistrictUseCases(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetDetailDistrictUseCases } from 'src/usecases/district/public/get-detail-district.usecase';

export const GetDetailDistrictProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetDetailDistrictUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetDetailDistrictUseCases(unitOfWork)),
};

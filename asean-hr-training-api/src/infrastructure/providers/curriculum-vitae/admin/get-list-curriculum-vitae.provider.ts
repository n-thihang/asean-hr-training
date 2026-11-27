import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListCurriculumVitaeByAdminUseCase } from 'src/usecases/curriculum-vitae/admin/get-list-curriculum-vitae.usecase';
export const GetListCurriculumVitaeByAdminProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListCurriculumVitaeByAdminUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListCurriculumVitaeByAdminUseCase(unitOfWork)),
};

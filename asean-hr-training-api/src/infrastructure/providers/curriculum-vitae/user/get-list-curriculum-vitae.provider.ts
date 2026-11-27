import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GetListCurriculumVitaeByUserUseCase } from 'src/usecases/curriculum-vitae/user/get-list-curriculum-vitae.usecase';

export const GetListCurriculumVitaeByUserProvider = {
  inject: [UnitOfWork],
  provide: UsecasesProxyProvide.GetListCurriculumVitaeByUserUseCase,
  useFactory: (unitOfWork: UnitOfWork) => new UseCaseProxy(new GetListCurriculumVitaeByUserUseCase(unitOfWork)),
};

import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UpdateHowToUsecases } from 'src/usecases/how-to/admin/update-howto.usercase';

export const UpdateHowToProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.UpdateHowToUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new UpdateHowToUsecases(unitOfWork, firebaseService)),
};

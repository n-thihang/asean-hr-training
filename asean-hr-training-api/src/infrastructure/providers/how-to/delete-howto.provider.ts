import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DeleteHowToUsecases } from 'src/usecases/how-to/admin/delete-howto.usecase';

export const DeleteHowToProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.DeleteHowToUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new DeleteHowToUsecases(unitOfWork, firebaseService)),
};

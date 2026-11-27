import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories/';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateHowToUsecases } from 'src/usecases/how-to/admin/create-howto.usecase';

export const CreateHowToProvider = {
  inject: [UnitOfWork, FirebaseService],
  provide: UsecasesProxyProvide.CreateHowToUseCase,
  useFactory: (unitOfWork: UnitOfWork, firebaseService: FirebaseService) =>
    new UseCaseProxy(new CreateHowToUsecases(unitOfWork, firebaseService)),
};

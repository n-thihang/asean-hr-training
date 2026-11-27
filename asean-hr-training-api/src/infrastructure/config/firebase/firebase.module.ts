import { FirebaseAdminModule } from '@infrastructure/services/firebase/firebase-admin.module';
import { Module } from '@nestjs/common';
import { EnvironmentConfigModule } from '../environment-config/environment-config.module';
import { EnvironmentConfigService } from '../environment-config/environment-config.service';
import * as admin from 'firebase-admin';
import { FirebaseConfig } from '@domain/config/firebase.interface';
@Module({
  imports: [
    FirebaseAdminModule.forRootAsync({
      imports: [EnvironmentConfigModule],
      inject: [EnvironmentConfigService],
      useFactory: (config: FirebaseConfig) => {
        return {
          credential: admin.credential.cert({
            privateKey: config.getFirebasePrivateKey(),
            clientEmail: config.getFirebaseClientEmail(),
            projectId: config.getFirebaseProjectId(),
          }),
          storageBucket: config.getFirebaseStorageBucket(),
          projectId: config.getFirebaseProjectId(),
        };
      },
    }),
  ],
  providers: [],
  exports: [FirebaseAdminModule],
})
export class FirebaseConfigModule {}

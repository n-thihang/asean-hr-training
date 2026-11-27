import { Module } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { FirebaseConfigModule } from '@infrastructure/config/firebase/firebase.module';

@Module({
  imports: [FirebaseConfigModule],
  providers: [FirebaseService],
  exports: [FirebaseService],
})
export class FirebaseModule {}

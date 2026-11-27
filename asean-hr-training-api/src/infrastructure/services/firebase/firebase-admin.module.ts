import { DynamicModule, Module, ModuleMetadata, Provider, Type } from '@nestjs/common';
import * as admin from 'firebase-admin';

export interface FirebaseAdmin {
  auth: admin.auth.Auth;
  messaging: admin.messaging.Messaging;
  db: admin.firestore.Firestore;
  storage: admin.storage.Storage;
}

const createInstances = (app: admin.app.App): FirebaseAdmin => ({
  auth: app.auth(),
  messaging: app.messaging(),
  db: app.firestore(),
  storage: app.storage(),
});

export type FirebaseOptions = {
  googleApplicationCredential?: string | admin.ServiceAccount;
} & Omit<admin.AppOptions, 'credential'>;

export const getFirebaseAdmin = (options?: FirebaseOptions): FirebaseAdmin => {
  if (!options || Object.values(options).filter((v) => !!v).length === 0) {
    return createInstances(admin.initializeApp());
  }

  const { googleApplicationCredential: serviceAccountPath, ...appOptions } = options;

  return createInstances(
    admin.apps.length
      ? admin.app()
      : admin.initializeApp({
          credential: serviceAccountPath ? admin.credential.cert(serviceAccountPath) : undefined,
          ...appOptions,
        }),
  );
};

export interface FirebaseOptionsFactory {
  createFirebaseOptions(): Promise<FirebaseOptions> | FirebaseOptions;
}

export interface FirebaseAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  inject?: any[];
  useExisting?: Type<FirebaseOptionsFactory>;
  useClass?: Type<FirebaseOptionsFactory>;
  useFactory?: (...args: any[]) => Promise<FirebaseOptions> | FirebaseOptions;
}

@Module({})
export class FirebaseAdminModule {
  static forRootAsync(options: FirebaseAsyncOptions): DynamicModule {
    const firebaseProvider: Provider = {
      inject: ['FIREBASE_TOKEN'],
      provide: 'FIREBASE_ADMIN',
      useFactory: (options: FirebaseOptions) => getFirebaseAdmin(options),
    };

    const asyncProviders = this.createAsyncProviders(options);
    return {
      module: FirebaseAdminModule,
      imports: options.imports || [],
      providers: [...asyncProviders, firebaseProvider],
      exports: [firebaseProvider, ...asyncProviders],
    };
  }

  private static createAsyncProviders(options: FirebaseAsyncOptions): Provider[] {
    if (options.useExisting || options.useFactory) {
      return [this.createAsyncOptionsProvider(options)];
    }

    const providers: Provider[] = [this.createAsyncOptionsProvider(options)];

    if (options.useClass) {
      providers.push({
        provide: options.useClass,
        useClass: options.useClass,
      });
    }

    return providers;
  }

  private static createAsyncOptionsProvider(options: FirebaseAsyncOptions): Provider {
    if (options.useFactory) {
      return {
        provide: 'FIREBASE_TOKEN',
        useFactory: options.useFactory,
        inject: options.inject || [],
      };
    }

    if (options.useExisting) {
      return {
        provide: 'FIREBASE_TOKEN',
        useFactory: async (optionsFactory: FirebaseOptionsFactory): Promise<FirebaseOptions> =>
          await optionsFactory.createFirebaseOptions(),
        inject: [options.useExisting],
      };
    }

    return {
      provide: 'FIREBASE_TOKEN',
      useFactory: async (optionsFactory: FirebaseOptionsFactory): Promise<FirebaseOptions> =>
        await optionsFactory.createFirebaseOptions(),
      inject: [options.useClass],
    };
  }
}

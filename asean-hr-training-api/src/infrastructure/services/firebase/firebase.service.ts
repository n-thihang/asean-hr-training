import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { Bucket } from '@google-cloud/storage';
import { Inject, Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { FirebaseAdmin } from './firebase-admin.module';
import { STORAGE_URL_EXPIRED_TIME } from '@infrastructure/common/constants';

@Injectable()
export class FirebaseService implements IFirebaseService {
  private storage: admin.storage.Storage;
  private bucket: Bucket;

  constructor(
    @Inject('FIREBASE_ADMIN')
    private readonly firebaseAdmin: FirebaseAdmin,
  ) {
    this.storage = this.firebaseAdmin.storage;
    this.bucket = this.storage.bucket();
  }

  public async uploadFile(fileName: string, buffer: Buffer, contentType: string): Promise<string> {
    const fileUpload = this.bucket.file(fileName);

    const stream = fileUpload.createWriteStream({
      resumable: false,
      contentType: contentType,
    });

    return new Promise((resolve, reject) => {
      stream.on('error', reject);
      stream.on('finish', async () => {
        const url = await fileUpload.getSignedUrl({
          action: 'read',
          expires: STORAGE_URL_EXPIRED_TIME,
        });
        resolve(url[0]);
      });
      stream.end(buffer);
    });
  }

  public async getFileUrl(fileName: string): Promise<string> {
    const file = this.bucket.file(fileName);
    const [exists] = await file.exists();
    if (!exists) {
      throw new Error('File not found');
    }
    const url = await file.getSignedUrl({
      action: 'read',
      expires: STORAGE_URL_EXPIRED_TIME,
    });
    return url[0];
  }

  public async deleteFile(fileName: string): Promise<void> {
    const file = this.bucket.file(fileName);
    const [exists] = await file.exists();
    if (!exists) {
      throw new Error('File not found');
    }
    await file.delete();
  }
}

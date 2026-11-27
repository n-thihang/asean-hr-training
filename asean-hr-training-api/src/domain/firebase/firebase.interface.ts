export interface IFirebaseService {
  uploadFile(fileName: string, buffer: Buffer, contentType: string): Promise<string>;
  getFileUrl(fileName: string): Promise<string>;
  deleteFile(fileName: string): Promise<void>;
}

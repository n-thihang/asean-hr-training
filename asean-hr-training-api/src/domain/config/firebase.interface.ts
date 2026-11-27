export interface FirebaseConfig {
  getFirebasePrivateKey(): string;
  getFirebaseClientEmail(): string;
  getFirebaseProjectId(): string;
  getFirebaseStorageBucket(): string;
}

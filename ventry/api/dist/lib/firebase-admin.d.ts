import * as admin from 'firebase-admin';
export declare const firebaseAdmin: typeof admin;
export interface VerifiedFirebaseUser {
    uid: string;
    email: string;
    name: string;
}
export declare function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser | null>;

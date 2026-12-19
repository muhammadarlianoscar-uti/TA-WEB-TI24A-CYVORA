import * as admin from 'firebase-admin';

if (!admin.getApps.length) {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID || 'ventry-app-id',
  });
}

export const firebaseAdmin = admin;
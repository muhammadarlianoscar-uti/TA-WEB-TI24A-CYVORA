import * as admin from 'firebase-admin';
if (!admin.getApps.length) {
    admin.initializeApp({
        projectId: process.env.FIREBASE_PROJECT_ID || 'ventry-app-id',
    });
}
export const firebaseAdmin = admin;
export async function verifyFirebaseIdToken(idToken) {
    if (!idToken)
        return null;
    try {
        const decoded = await firebaseAdmin.auth().verifyIdToken(idToken);
        if (!decoded.email)
            return null;
        return {
            uid: decoded.uid,
            email: decoded.email.toLowerCase(),
            name: decoded.name || decoded.email.split('@')[0],
        };
    }
    catch {
        return null;
    }
}
//# sourceMappingURL=firebase-admin.js.map
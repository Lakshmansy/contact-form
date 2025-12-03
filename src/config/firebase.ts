import { initializeApp, cert, getApps, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import * as dotenv from 'dotenv';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let db: Firestore;

export const initializeFirebase = (): Firestore => {
    if (!getApps().length) {
        // Initialize Firebase Admin SDK
        const projectId = process.env.FIREBASE_PROJECT_ID;

        // Try to load credentials for local development
        let credential;

        // Option 1: Check if GOOGLE_APPLICATION_CREDENTIALS env var is set
        if (process.env.GOOGLE_APPLICATION_CREDENTIALS && existsSync(process.env.GOOGLE_APPLICATION_CREDENTIALS)) {
            const serviceAccount = JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8'));
            credential = cert(serviceAccount);
            console.log('✅ Using Firebase credentials from GOOGLE_APPLICATION_CREDENTIALS');
        }
        // Option 2: Look for the service account file in project root
        else {
            const credentialsPath = join(__dirname, '..', '..', `${projectId}-firebase.json`);
            if (existsSync(credentialsPath)) {
                const serviceAccount = JSON.parse(readFileSync(credentialsPath, 'utf8'));
                credential = cert(serviceAccount);
                console.log('✅ Using Firebase credentials from local file:', credentialsPath);
            } else {
                console.log('⚠️  No credentials file found. Using application default credentials (works in production).');
            }
        }

        // Initialize with or without explicit credentials
        initializeApp({
            projectId,
            ...(credential && { credential }),
        });
    }

    db = getFirestore();
    return db;
};

export const getDb = (): Firestore => {
    if (!db) {
        return initializeFirebase();
    }
    return db;
};

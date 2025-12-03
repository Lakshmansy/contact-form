import { Router, Request, Response } from 'express';
import { getDb } from '../config/firebase.js';
import { Contact } from '../types/contact.js';

const router = Router();
const COLLECTION_NAME = process.env.FIREBASE_COLLECTION_NAME || 'contacts';

/**
 * POST /api/contacts
 * Create a new contact entry in Firestore
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const contactData: Contact = req.body;

        // Validate required fields
        if (!contactData.host || !contactData.name) {
            res.status(400).json({
                success: false,
                error: 'Missing required fields: host and name are required',
            });
            return;
        }

        // Validate at least one contact method is provided
        if (!contactData.email && !contactData.phone) {
            res.status(400).json({
                success: false,
                error: 'At least one contact method (email or phone) is required',
            });
            return;
        }

        // Add timestamp
        const contactWithTimestamp = {
            ...contactData,
            createdAt: new Date().toISOString(),
        };

        // Save to Firestore
        const db = getDb();
        const docRef = await db.collection(COLLECTION_NAME).add(contactWithTimestamp);

        res.status(201).json({
            success: true,
            message: 'Contact saved successfully',
            data: {
                id: docRef.id,
                ...contactWithTimestamp,
            },
        });
    } catch (error) {
        console.error('Error saving contact:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to save contact',
            message: error instanceof Error ? error.message : 'Unknown error',
        });
    }
});

/**
 * GET /api/contacts
 * Retrieve all contacts from Firestore
 */
router.get('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const db = getDb();
        const snapshot = await db.collection(COLLECTION_NAME).get();

        const contacts = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts,
        });
    } catch (error) {
        console.error('Error retrieving contacts:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve contacts',
            message: error instanceof Error ? error.message : 'Unknown error',
        });
    }
});

export default router;

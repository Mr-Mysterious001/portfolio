import { Router } from 'express';
import { submitContact, getContacts, markRead, deleteContact } from '../controllers/contactController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.post('/', submitContact);           // Public - submit contact form
router.get('/', auth, getContacts);         // Admin - view all messages
router.put('/:id/read', auth, markRead);    // Admin - mark as read
router.delete('/:id', auth, deleteContact); // Admin - delete message

export default router;

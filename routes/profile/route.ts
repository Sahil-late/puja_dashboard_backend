import { Router } from 'express';
import { updateProfile,Profile,changePassword } from '../../features/admin/admin.controller.js';
import { upload } from '../../middlewares/admin.upload.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.put(
    '/update',
    authenticate,
    upload.single('profilePic'),
    updateProfile
);

router.put(
    '/changePassword',
    authenticate,
    changePassword
);

router.get(
    '/',
    authenticate,
    Profile
);

export default router;
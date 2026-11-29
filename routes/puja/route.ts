import { Router } from 'express';
import { addPujaController,getPujasController ,updatePujaController,deletePujaController} from '../../features/pujas/puja.controller.js';

const router = Router();

router.post('/add', addPujaController);
router.get('/update', updatePujaController)
router.get('/delete', deletePujaController)
router.get('/', getPujasController);

export default router;
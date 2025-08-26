import { Router } from 'express';
import { ZetexaController } from '../../controllers/service_controller/zetexa_controller';

const router = Router();

router.post('/auth/login', ZetexaController.login);
router.get('/countries', ZetexaController.getCountries);

export default router;

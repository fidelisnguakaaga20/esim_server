import { Router } from 'express';
import { ZetexaController } from '../../controllers/service_controller/zetexa_controller';
import { validate } from '../../middle_ware/zod_validation';
import {
  zetexa_login_schema,
  zetexa_order_schema,
} from '../../schemas/zetexa_schemas/zetexa_login_validation';

const router = Router();

router.post('/login', validate(zetexa_login_schema), ZetexaController.login);

router.post(
  '/create_order',
  validate(zetexa_order_schema),
  ZetexaController.createZetexaOrder
);

router.post('/reseller_balance', ZetexaController.getResellerBalance);

// countries
router.get('/v1_countries', ZetexaController.getCountries);
router.get('/v2_countries', ZetexaController.getV2Countries);

// region
router.get('/v1_regions', ZetexaController.getRegions);
router.get('/v2_regions', ZetexaController.getV2Regions);

// package
router.get('/package_by_country', ZetexaController.getPackagesCountries);

// token_automation
router.get('/token-info', ZetexaController.getTokenInfo);
router.post('/refresh-token', ZetexaController.manualRefresh);
router.get('/token-health', ZetexaController.tokenHealth);

export default router;

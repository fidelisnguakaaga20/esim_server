import { Router } from 'express';
import {
  login_user,
  register_user,
} from '../../controllers/auth_controller/user_auth_controller';
import { validate } from '../../middle_ware/zod_validation';
import {
  login_user_schema,
  register_user_schema,
} from '../../schemas/auth_schemas/user_validation';

const router = Router();

router.post('/register', validate(register_user_schema), register_user);
router.post('/login', validate(login_user_schema), login_user);

export default router;

import { Router } from 'express';
import { paymentTransactionSchema } from '../../schemas/order_payment_schemas/payment_transaction_schema';
import { validate } from '../../middle_ware/zod_validation';
import { create_payment_transaction } from '../../controllers/order_and_transaction_controller/payment_transaction_controller';

const router = Router();

router.post(
  '/payment_transaction',
  validate(paymentTransactionSchema),
  create_payment_transaction
);

export default router;

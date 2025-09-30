import { configs } from '../config';

export function getCreds() {
  return {
    email: configs.ESIM_ZETEXA_EMAIL,
    password: configs.ESIM_ZETEXA_PASSWORD,
  };
}

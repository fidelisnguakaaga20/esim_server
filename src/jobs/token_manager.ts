import cron from 'node-cron';
import { ZetexaService } from '../services/zetexa_service';
import { configs } from '../config';

const zetexaService = new ZetexaService();

const {
  TOKEN_REFRESH_AFTER_DAYS,
  TOKEN_REFRESH_RETRY_HOURS,
  ESIM_ZETEXA_EMAIL,
  ESIM_ZETEXA_PASSWORD,
} = configs;

export function startTokenManager() {
  const creds = { email: ESIM_ZETEXA_EMAIL, password: ESIM_ZETEXA_PASSWORD };

  // Run every day at midnight
  cron.schedule('0 0 * * *', async () => {
    console.log('[TokenManager] Daily token refresh check...');

    try {
      const tokenInfo = await zetexaService.getTokenInfo();

      if (!tokenInfo) {
        console.log('[TokenManager] No token found. Creating new...');
        await zetexaService.createToken(creds);
        return;
      }

      const tokenAgeDays =
        (Date.now() - tokenInfo.createdAt.getTime()) / (1000 * 60 * 60 * 24);

      if (tokenAgeDays >= TOKEN_REFRESH_AFTER_DAYS) {
        console.log(
          `[TokenManager] Token is ${tokenAgeDays.toFixed(
            1
          )} days old. Refreshing...`
        );
        await zetexaService.refreshToken(creds);
        console.log('[TokenManager] Token refreshed successfully.');
      } else {
        // await zetexaService.refreshToken(creds);
        console.log('[TokenManager] Token still valid. No action.');
      }
    } catch (err: any) {
      console.error('[TokenManager] Token refresh failed:', err.message);
      console.log(
        `[TokenManager] Will retry in ${TOKEN_REFRESH_RETRY_HOURS} hour(s)...`
      );

      // schedule retry after failure
      cron.schedule(`0 */${TOKEN_REFRESH_RETRY_HOURS} * * *`, async () => {
        try {
          console.log('[TokenManager] Retrying failed token refresh...');
          await zetexaService.refreshToken(creds);
          console.log('[TokenManager] Retry successful.');
        } catch (retryErr: any) {
          console.error('[TokenManager] Retry failed:', retryErr.message);
        }
      });
    }
  });
}

export function stopTokenManager() {
  console.log('[TokenManager] Stopping token manager (cron jobs will end).');
}

import axios from 'axios';
import type { AxiosInstance } from 'axios';
import axiosRetry from 'axios-retry';
import { isServerError } from '../middle_ware/axios_server_error';
import { ZetexaService } from '../services/zetexa_service';
import { configs } from '.';

const { ESIM_ZETEXA_EMAIL, ESIM_ZETEXA_PASSWORD, ZETEXA_ACCESS_TOKEN } =
  configs;

export class HttpClient {
  private client: AxiosInstance;

  constructor(baseURL: string, timeout: any, retries: any) {
    this.client = axios.create({
      baseURL,
      timeout,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        AccessToken: ZETEXA_ACCESS_TOKEN,
      },
    });

    // Retry failed requests
    axiosRetry(this.client, {
      retries,
      retryDelay: axiosRetry.exponentialDelay,
      retryCondition: (error) =>
        axiosRetry.isNetworkOrIdempotentRequestError(error) ||
        isServerError(error),
    });

    // --- Smart interceptor for 401 handling ---
    this.client.interceptors.response.use(
      (res) => res,
      async (error) => {
        if (error.response && error.response.status === 401) {
          console.warn('[HttpClient] 401 detected. Refreshing token...');
          try {
            const service = new ZetexaService();
            const creds = {
              email: ESIM_ZETEXA_EMAIL,
              password: ESIM_ZETEXA_PASSWORD,
            };
            const newToken = await service.refreshToken(creds);

            this.client.defaults.headers.common[
              'Authorization'
            ] = `Bearer ${newToken.session_token}`;
            error.config.headers[
              'Authorization'
            ] = `Bearer ${newToken.session_token}`;

            return this.client.request(error.config);
          } catch (refreshErr: any) {
            console.error(
              '[HttpClient] Refresh failed after 401:',
              refreshErr.message
            );
          }
        }
        return Promise.reject(error);
      }
    );
  }

  get instance(): AxiosInstance {
    return this.client;
  }
}

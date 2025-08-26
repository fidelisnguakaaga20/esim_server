import axios from 'axios';
import type { AxiosInstance } from 'axios';
import axiosRetry from 'axios-retry';
import { isServerError } from '../middle_ware/axios_server_error';

export class HttpClient {
  private client: AxiosInstance;

  constructor(baseURL: string, timeout: any, retries: any) {
    this.client = axios.create({
      baseURL,
      timeout,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    // Retry failed requests
    // axiosRetry(this.client, {
    //   retries,
    //   retryDelay: axiosRetry.exponentialDelay,
    //   retryCondition: (error) =>
    //     axiosRetry.isNetworkOrIdempotentRequestError(error) ||
    //     isServerError(error),
    // });
  }

  get instance(): AxiosInstance {
    return this.client;
  }
}

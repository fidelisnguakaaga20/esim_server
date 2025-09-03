import { configs } from '../config';
import { HttpClient } from '../config/axios_client';
import type {
  AuthCredentials,
  Country,
  Package,
  TokenResponse,
} from '../types/configs_types/zetexa_types';

const { ESIM_THIRD_PARTY, TIMEOUT, RETRIES } = configs;

export class ZetexaService {
  private http: HttpClient;
  private token: string | null = null;
  private tokenExpiry: number | null = null;

  constructor() {
    this.http = new HttpClient(ESIM_THIRD_PARTY as string, TIMEOUT, RETRIES);
  }

  async createToken(credentials: AuthCredentials): Promise<TokenResponse> {
    const response = await this.http.instance.post<TokenResponse>(
      '/Create-Token',
      credentials
    );

    this.token = response.data.token;
    if (response.data.expiresIn) {
      this.tokenExpiry = Date.now() + response.data.expiresIn * 1000;
    }

    // set auth header for next requests
    this.http.instance.defaults.headers.common[
      'Authorization'
    ] = `Bearer ${this.token}`;

    return response.data;
  }

  isAuthenticated(): boolean {
    return !!this.token && (!this.tokenExpiry || Date.now() < this.tokenExpiry);
  }

  async getCountries(): Promise<Country[]> {
    // if (!this.isAuthenticated()) {
    //   throw new Error('Not authenticated with Zetexa');
    // }

    const response = await this.http.instance.get<Country[]>(
      '/v1/Countries-List'
    );

    return response.data;
  }

  async getPackages(
    country_code: string,
    min_price: number = 0,
    max_price: number = 100000
  ): Promise<Package[]> {
    const response = await this.http.instance.get<Package[]>('/Packages-List', {
      params: {
        filterby: 'Country',
        country_code,
        min_price,
        max_price,
      },
    });
    return response.data;
  }
}

import { configs } from '../config';
import { HttpClient } from '../config/axios_client';
import { SessionToken } from '../models/session_token';
import type {
  AuthCredentials,
  AuthLoginResponse,
  Country,
  Package,
  Region,
  ResellerBalanceResponse,
  TokenResponse,
  ZetexaOrderRequest,
  ZetexaOrderResponse,
} from '../types/configs_types/zetexa_types';

const { ESIM_THIRD_PARTY, TIMEOUT, RETRIES, TOKEN_EXPIRY_DAYS } = configs;

export class ZetexaService {
  private http: HttpClient;
  private cachedToken: string | null = null;
  private cachedExpiry: number | null = null;

  constructor() {
    this.http = new HttpClient(ESIM_THIRD_PARTY as string, TIMEOUT, RETRIES);
  }

  async createToken(credentials: AuthCredentials): Promise<TokenResponse> {
    const res = await this.http.instance.post<TokenResponse>(
      '/v1/Create-Token',
      credentials
    );

    if (!res.data.success || !res.data.session_token) {
      throw new Error(
        res.data.message || 'Failed to create token (invalid credentials)'
      );
    }

    const token = res.data.session_token;
    const expiresIn = res.data.expiresIn || TOKEN_EXPIRY_DAYS * 86400;
    const expiresAt = new Date(Date.now() + expiresIn * 1000);

    await SessionToken.deleteMany({});
    await SessionToken.create({
      token,
      createdAt: new Date(),
      expiresAt,
      lastRefreshStatus: 'success',
      lastRefreshMessage: 'Token created successfully',
    });

    this.cachedToken = token;
    this.cachedExpiry = expiresAt.getTime();
    this.http.instance.defaults.headers.common[
      'Authorization'
    ] = `Bearer ${token}`;

    return res.data;
  }

  // isAuthenticated(): boolean {
  //   return !!this.token && (!this.tokenExpiry || Date.now() < this.tokenExpiry);
  // }

  /** Retrieve valid token (from cache or DB) */
  async getValidToken(credentials: AuthCredentials): Promise<string> {
    if (
      this.cachedToken &&
      this.cachedExpiry &&
      Date.now() < this.cachedExpiry
    ) {
      return this.cachedToken;
    }

    const tokenDoc = await SessionToken.findOne({});
    if (tokenDoc && tokenDoc.expiresAt.getTime() > Date.now()) {
      this.cachedToken = tokenDoc.token;
      this.cachedExpiry = tokenDoc.expiresAt.getTime();
      this.http.instance.defaults.headers.common[
        'Authorization'
      ] = `Bearer ${tokenDoc.token}`;
      return tokenDoc.token;
    }

    // if no valid token, create one
    const newToken = await this.createToken(credentials);
    return newToken.session_token;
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

  async getV2Countries(credentials: AuthCredentials): Promise<Country[]> {
    // if (!this.isAuthenticated()) {
    //   throw new Error('Not authenticated with Zetexa');
    // }

    await this.getValidToken(credentials);

    const response = await this.http.instance.get<Country[]>(
      '/v2/Countries-List'
    );

    return response.data;
  }

  async getPackagesCountries(
    credentials: AuthCredentials,
    country_code: string,
    min_price: number = 0,
    max_price: number = 100000
  ): Promise<Package[]> {
    await this.getValidToken(credentials);

    const response = await this.http.instance.get<Package[]>(
      '/v1/Packages-List',
      {
        params: {
          filterby: 'Country',
          country_code,
          min_price,
          max_price,
        },
      }
    );

    return response.data;
  }

  async getRegions(): Promise<Region[]> {
    const response = await this.http.instance.get<Region[]>('/v1/Regions-List');
    return response.data;
  }

  async getV2Regions(credentials: AuthCredentials): Promise<Region[]> {
    await this.getValidToken(credentials);

    const response = await this.http.instance.get<Region[]>('/v2/Regions-List');
    return response.data;
  }

  async createOrder(
    credentials: AuthCredentials,
    orderData: ZetexaOrderRequest
  ): Promise<ZetexaOrderResponse> {
    // Ensure we have a valid token
    await this.getValidToken(credentials);

    console.log(orderData, 'orderData___orderData');

    // Send request
    const response = await this.http.instance.post<ZetexaOrderResponse>(
      '/v1/Create-Order',
      orderData
    );

    console.log(response.data, 'response');

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create Zetexa order');
    }

    return response.data;
  }

  async resellerBalance(
    credentials: AuthCredentials
  ): Promise<ResellerBalanceResponse> {
    // Ensure we have a valid token
    await this.getValidToken(credentials);

    console.log(credentials, 'season of work');

    // Send request
    const response = await this.http.instance.post<ResellerBalanceResponse>(
      '/v1/Reseller-Balance'
    );

    console.log(response.data, 'response.data___response.data');

    if (!response.data.success) {
      throw new Error(
        response.data.message || 'Failed to return Resellers balance'
      );
    }

    return response.data;
  }

  async getTokenInfo() {
    return SessionToken.findOne({});
  }

  async refreshToken(credentials: AuthCredentials) {
    return this.createToken(credentials);
  }
}

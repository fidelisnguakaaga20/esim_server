export interface Country {
  id: string;
  name: string;
  code: string;
  capital?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface TokenResponse {
  success: boolean;
  message?: string;
  session_token: string;
  expiresIn?: number;
  refreshToken?: string;
}

export interface ApiError {
  status: number;
  message: string;
  details?: any;
}

export interface Package {
  id: string;
  name: string;
  country_code: string;
  price: number;
  validity: number;
  data: string;
}

export interface Region {
  id: string;
  name: string;
  country_code: string;
}

export interface AuthLoginResponse {
  data: {
    success: boolean;
    message?: string;
    token?: string;
    expiresIn?: number;
  };
}

export interface ZetexaOrderRequest {
  package_id: string;
  country: string;
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  state?: string | undefined;
  city?: string | undefined;
  pincode?: string | undefined;
  phone_number?: string | undefined;
}

export interface ZetexaOrderResponse {
  success: boolean;
  message: string;
  order_id: string;
  net_amount: number;
  gross_amount: number;
  total: number;
  status: string;
  ekyc_link?: string;
  ekyc_mail_to?: string;
  sims?: Record<string, any>;
}

export interface ResellerBalanceResponse {
  success: boolean;
  message: string;
  balance: number;
}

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
  token: string;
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

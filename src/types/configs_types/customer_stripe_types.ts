export interface CreateCustomerRequest {
  email: string;
  name: string;
  phone?: string;
  address?: CustomerAddress;
  metadata?: Record<string, string>;
}

export interface CustomerAddress {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface CustomerResponse {
  customerId: string;
  email: string;
  name: string;
  phone?: string;
  address?: CustomerAddress;
  created: string;
  metadata: Record<string, string>;
  defaultPaymentMethod?: string;
}

export interface UpdateCustomerRequest {
  email?: string;
  name?: string;
  phone?: string;
  address?: CustomerAddress;
  metadata?: Record<string, string>;
}

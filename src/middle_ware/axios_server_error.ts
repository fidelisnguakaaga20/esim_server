import type { AxiosError } from 'axios';

export function isServerError(error: any): boolean {
  return (
    (error as AxiosError).response?.status !== undefined &&
    (error as AxiosError).response!.status >= 500
  );
}

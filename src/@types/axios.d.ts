import 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    disableToast?: boolean;
  }
}

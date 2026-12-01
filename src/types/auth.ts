export interface User {
  fullName: string;
  email: string;
  birthDate?: string;
  phoneNumber?: string;
  password: string;
}

export type ScreenName = 'signup' | 'login';

export interface CountryOption {
  code: string;
  dialCode: string;
  name: string;
  flagKey: 'flagEng' | 'flagUs' | 'flagPk';
}

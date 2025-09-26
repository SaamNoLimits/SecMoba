export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  createdAt: string;
  lastLogin: string;
  securityScore?: number;
  preferences: UserPreferences;
}

export interface UserPreferences {
  notifications: boolean;
  autoScan: boolean;
  biometricAuth: boolean;
  dataSharing: boolean;
  darkMode: boolean;
  scanFrequency: 'daily' | 'weekly' | 'monthly';
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  clearError: () => void;
}

export interface OAuthResponse {
  type: 'success' | 'error' | 'cancel';
  params?: {
    access_token?: string;
    id_token?: string;
    error?: string;
  };
}

export interface GoogleUserInfo {
  id: string;
  email: string;
  verified_email: boolean;
  name: string;
  given_name: string;
  family_name: string;
  picture: string;
  locale: string;
}

export interface LoginData {
  email: string;
  password: string;
}
export interface RegisterData {
  email: string;
  username: string;
  password: string;
  avatar?: File | null;
  roles: string[];
}
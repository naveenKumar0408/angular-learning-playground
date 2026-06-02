export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'editor' | 'viewer';
  active: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar: string;
  wallet?: string;

  created_at: string;
}
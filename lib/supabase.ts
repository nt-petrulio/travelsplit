import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types (will be generated from Supabase CLI)
export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  monobank_token: string | null;
  sense_token: string | null;
  created_at: string;
  updated_at: string;
};

export type Asset = {
  id: string;
  user_id: string;
  name: string;
  type: 'bank' | 'crypto' | 'investment' | 'cash';
  currency: string;
  balance: number;
  is_active: boolean;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
  created_at: string;
};

export type Expense = {
  id: string;
  user_id: string;
  asset_id: string | null;
  category_id: string | null;
  amount: number;
  currency: string;
  description: string;
  merchant: string | null;
  mcc_code: number | null;
  country: string | null;
  date: string;
  is_shared: boolean;
  trip_id: string | null;
  source: 'manual' | 'monobank' | 'sense';
  monobank_id: string | null;
  receipt_url: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type Trip = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  start_date: string | null;
  end_date: string | null;
  currencies: string[];
  is_active: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type TripParticipant = {
  id: string;
  trip_id: string;
  user_id: string;
  role: 'owner' | 'member';
  joined_at: string;
};

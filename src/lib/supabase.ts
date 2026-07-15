import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase env vars. Check .env for VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// ---- Types ----

export interface AppRow {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  description: string | null;
  category: string | null;
  platform: string | null;
  icon_url: string | null;
  download_url: string | null;
  cloud_url: string | null;
  version: string | null;
  file_size: string | null;
  rating: number;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface PlanRow {
  id: string;
  name: string;
  duration_years: number;
  price: number;
  currency: string;
  description: string | null;
  features: string[];
  is_popular: boolean;
  sort_order: number;
  is_active: boolean;
}

export interface CustomerRow {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  notes: string | null;
  created_at: string;
}

export interface SubscriptionRow {
  id: string;
  customer_id: string;
  plan_id: string | null;
  app_id: string | null;
  start_date: string;
  end_date: string;
  status: string;
  amount_paid: number | null;
  payment_method: string | null;
  activation_code: string | null;
  notes: string | null;
  created_at: string;
}

export interface GalleryImageRow {
  id: string;
  title: string | null;
  description: string | null;
  image_url: string;
  category: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: string;
}

export interface SupportMessageRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

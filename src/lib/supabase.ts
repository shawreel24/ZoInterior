import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://ghltjajrmdohibzrrxtt.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_-UHiYRJ_erWhN3GrwildEw_pQADLDlW';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export interface EnquiryRecord {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string | null;
  project_type: string;
  location: string;
  area_sqft: string | null;
  message: string;
  status: string;
}

export interface ConsultationRecord {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  location: string;
  preferred_date: string | null;
  notes: string | null;
  base_amount_inr: number;
  gateway_fee_inr: number;
  total_amount_inr: number;
  razorpay_payment_id: string;
  status: string;
}

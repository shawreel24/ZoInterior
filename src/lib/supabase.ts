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

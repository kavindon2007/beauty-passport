import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          beauty_score: number;
          skin_type: string | null;
          hair_health: string | null;
          skin_tags: string[];
          hair_tags: string[];
          lifestyle_tags: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      visits: {
        Row: {
          id: string;
          customer_id: string;
          branch_name: string;
          service_done: string;
          stylist_name: string;
          stylist_notes: string | null;
          products_used: string[];
          service_rating: number;
          visit_date: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['visits']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['visits']['Insert']>;
      };
      recommendations: {
        Row: {
          id: string;
          customer_id: string;
          recommendation_type: string;
          content: any;
          generated_at: string;
          valid_until: string | null;
        };
        Insert: Omit<Database['public']['Tables']['recommendations']['Row'], 'id' | 'generated_at'>;
        Update: Partial<Database['public']['Tables']['recommendations']['Insert']>;
      };
      quiz_responses: {
        Row: {
          id: string;
          customer_id: string;
          answers: any;
          completed_at: string;
        };
        Insert: Omit<Database['public']['Tables']['quiz_responses']['Row'], 'id' | 'completed_at'>;
        Update: Partial<Database['public']['Tables']['quiz_responses']['Insert']>;
      };
    };
  };
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// DEMO STATE
let activeUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'; // Default: Priya

export const getActiveUserId = () => activeUserId;
export const setActiveUserId = (id: string) => { activeUserId = id; };

// HELPER FUNCTIONS

export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  // Demo Fallback
  if (!data || error) {
    const { DEMO_CUSTOMERS } = require('../constants/demoData');
    const demo = DEMO_CUSTOMERS.find((c: any) => c.id === userId);
    if (demo) return { data: demo, error: null };
  }
  
  return { data, error };
};

export const updateProfile = async (userId: string, updates: Database['public']['Tables']['profiles']['Update']) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId);
  return { data, error };
};

export const addVisit = async (visit: Database['public']['Tables']['visits']['Insert']) => {
  const { data, error } = await supabase
    .from('visits')
    .insert(visit);
  return { data, error };
};

export const getVisits = async (userId: string) => {
  const { data, error } = await supabase
    .from('visits')
    .select('*')
    .eq('customer_id', userId)
    .order('visit_date', { ascending: false });

  // Demo Fallback
  if (!data || data.length === 0) {
    const { DEMO_CUSTOMERS } = require('../constants/demoData');
    const demo = DEMO_CUSTOMERS.find((c: any) => c.id === userId);
    if (demo) return { data: demo.visits, error: null };
  }
  
  return { data, error };
};

export const saveRecommendation = async (recommendation: Database['public']['Tables']['recommendations']['Insert']) => {
  const { data, error } = await supabase
    .from('recommendations')
    .insert(recommendation);
  return { data, error };
};

export const getLatestRecommendation = async (userId: string, type?: string) => {
  let query = supabase
    .from('recommendations')
    .select('*')
    .eq('customer_id', userId)
    .order('generated_at', { ascending: false })
    .limit(1);

  if (type) {
    query = query.eq('recommendation_type', type);
  }

  const { data, error } = await query.single();
  
  // Demo Fallback for Journey
  if (!data && type === 'beauty_journey') {
    const { DEMO_CUSTOMERS } = require('../constants/demoData');
    const demo = DEMO_CUSTOMERS.find((c: any) => c.id === userId);
    if (demo) return { data: { content: demo.journey }, error: null };
  }

  return { data, error };
};

export const searchProfileByPhone = async (phone: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('phone', phone)
    .single();

  // Demo Search Fallback
  if (!data) {
    const { DEMO_CUSTOMERS } = require('../constants/demoData');
    const demo = DEMO_CUSTOMERS.find((c: any) => c.phone === phone);
    if (demo) return { data: demo, error: null };
  }

  return { data, error };
};

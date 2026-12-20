import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitConsultationBooking(payload) {
  if (!supabase) {
    throw new Error(
      'Supabase backend is not connected yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.'
    );
  }

  const { data, error } = await supabase
    .from('consultation_bookings')
    .insert([
      {
        full_name: payload.fullName,
        email: payload.email,
        phone: payload.phone || null,
        service_pillar: payload.servicePillar,
        preferred_date: payload.preferredDate,
        preferred_time: payload.preferredTime,
        notes: payload.notes || null,
      },
    ])
    .select('id')
    .single();

  if (error) throw error;
  return data;
}

export async function submitContactInquiry(payload) {
  if (!supabase) {
    throw new Error(
      'Supabase backend is not connected yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.'
    );
  }

  const { data, error } = await supabase
    .from('contact_inquiries')
    .insert([
      {
        full_name: payload.fullName,
        email: payload.email,
        company_name: payload.companyName || null,
        service_needed: payload.serviceNeeded,
        message: payload.message,
      },
    ])
    .select('id')
    .single();

  if (error) throw error;
  return data;
}

export async function subscribeNewsletter(email) {
  if (!supabase) {
    throw new Error(
      'Supabase backend is not connected yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.'
    );
  }

  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert([{ email }]);

  // Ignore duplicate email conflict gracefully
  if (error && error.code !== '23505') {
    throw error;
  }
}

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    '[Supabase] Missing env vars: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.\n' +
    'Add these to your hosting platform environment variables.'
  )
}

// Always create the client — even with empty strings it won't crash at import time.
// Individual queries will fail gracefully and be caught by try/catch in each service.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key'
)

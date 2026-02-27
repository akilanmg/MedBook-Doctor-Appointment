import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://kpohmnxysrcuhlwhratu.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtwb2htbnh5c3JjdWhsd2hyYXR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0MDg0NjQsImV4cCI6MjA4Njk4NDQ2NH0.qHNTG0xVJhAmV73CxY2OuAlqUPTIFYRNlpToG8HStYI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

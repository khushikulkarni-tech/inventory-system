import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hxxiooccxzqzczofyawk.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4eGlvb2NjeHpxemN6b2Z5YXdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0NzMwNTcsImV4cCI6MjA4MzA0OTA1N30.OlenV5o3B__usvVB_9NCQkoalNaBowQ8rkJ4AEGTJ1I'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://roduouroegnkzpqkrzpp.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvZHVvdXJvZWdua3pwcWtyenBwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNzQ0MjksImV4cCI6MjA3MDY1MDQyOX0.d1DUwmDV1kk_EfYcdLLnSCkrJn36xGZBHZZts_Gptew"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

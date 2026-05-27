import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://fwzwvkrzpjmrydmoljpj.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3end2a3J6cGptcnlkbW9sanBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4OTE2MzQsImV4cCI6MjA5NTQ2NzYzNH0.g0H4TxVICpuN0Hd8KfFppIeVKR4BOPpln4_Rgs2A4sw'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)
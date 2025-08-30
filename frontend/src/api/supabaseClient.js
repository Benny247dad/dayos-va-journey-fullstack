import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://oxgekxrtsfbnrfguryhq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im94Z2VreHJ0c2ZibnJmZ3VyeWhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MTE3MTgsImV4cCI6MjA3MjA4NzcxOH0.iGztkO6jrxAeEhdga1i_-rh8ucQVOmuXNt7xG4bqiIs';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zsxbmmapddvhwtslkxsb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzeGJtbWFwZGR2aHd0c2xreHNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5Nzk2NzUsImV4cCI6MjA4NjU1NTY3NX0.gZL4bJYoH2femzWcdKA6_zI-HNPeYjmc9tJA1eJ3WGI';

export const supabase = createClient(supabaseUrl, supabaseKey);
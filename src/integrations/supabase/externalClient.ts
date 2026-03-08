import { createClient } from "@supabase/supabase-js";

const EXTERNAL_SUPABASE_URL = "https://ebqubyzhpkcxtvfgmlvl.supabase.co";
const EXTERNAL_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVicXVieXpocGtjeHR2ZmdtbHZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NDUzNjQsImV4cCI6MjA4ODAyMTM2NH0.wdXwgKK3-Me-mjvT035U8Kq88_c8LD4D0KHHppwL6vs";

export const externalSupabase = createClient(EXTERNAL_SUPABASE_URL, EXTERNAL_SUPABASE_ANON_KEY);

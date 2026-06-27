import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "https://obbtjqphsglzycymdcym.supabase.co";
const supabaseKey = "sb_publishable_rgH8umJsJ2li1Q0QMlxhOA_wubVEMoC";

export const supabase = createClient(supabaseUrl, supabaseKey);
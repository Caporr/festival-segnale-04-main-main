// Indirizzo del progetto e publishable key: possono stare nel sito,
// i dati sono protetti dalle regole di sola lettura (RLS).
// La secret key NON va mai qui.
const SUPABASE_URL = 'https://opgpmrieonfuyrxxtjzv.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_tqRig_LNudFsGMIZ1RJbvw_L6bwSpdj';

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
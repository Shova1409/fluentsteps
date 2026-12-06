const SUPABASE_URL = "https://percihpbitoctfrltgjf.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_RSUtdcagp-Fe1qPDlYvqfQ_2EzNsP3R";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

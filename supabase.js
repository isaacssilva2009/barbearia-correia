import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://houdvauhnfejhqullvta.supabase.co';

const supabaseKey = 'sb_publishable_-qBMb2_nWO_Z8eaxcXan_Q_Q0rGIc3E';

export const supabase = createClient(supabaseUrl, supabaseKey);

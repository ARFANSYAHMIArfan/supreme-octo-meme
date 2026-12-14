
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://xjosbhzmkysfzawbbobe.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_M9u423bCooNhPeW51QHR3g_Nd3vRx6Q';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// utils/supabaseClient.ts

import { createPagesBrowserClient } from '@supabase/auth-helpers-nextjs';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

// This one is for the client (browser) side
export const supabase = createPagesBrowserClient();

// This one is for server components if needed
export const getSupabaseServer = () => {
  return createServerComponentClient({ cookies });
};
